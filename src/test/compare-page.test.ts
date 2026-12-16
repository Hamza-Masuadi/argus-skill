/*
 * Opens the shipped assets/compare.html in a real headless browser, served over http with a
 * directions.json beside it, and reads what the page shows over the browser's debugging connection.
 * Skipped when no Chrome-family browser is installed.
 */
import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as http from 'node:http';
import * as net from 'node:net';
import * as os from 'node:os';
import * as path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { findBrowser, stopBrowser } from '../scripts/shot';

const root = path.join(__dirname, '..', '..');
const page = path.join(root, 'skills', 'argus', 'assets', 'compare.html');
const browser = findBrowser();
const skip = browser ? false : 'no Chrome-family browser installed';
const mixAC = `(() => {
  const inputs = document.querySelectorAll('.mix input');
  inputs[0].click();
  inputs[2].click();
  document.getElementById('copyMix').click();
  return true;
})()`;

/** Serve compare.html (or the given html in its place), a.html and the given directions.json (none when null); open it in the browser and return what the page shows. */
async function open(directions: unknown, hash = '', html?: string, selection?: 'single' | 'mix') {
  const files: Record<string, string> = {
    '/compare.html': html ?? fs.readFileSync(page, 'utf8'),
    '/a.html': '<!doctype html><title>A</title><p>A</p>',
    '/b.html': '<!doctype html><title>B</title><p>B</p>',
    '/c.html': '<!doctype html><title>C</title><p>C</p>',
  };
  if (directions !== null) files['/directions.json'] = JSON.stringify(directions);
  let late = true;
  const server = http.createServer((req, res) => {
    let body: string | undefined = files[(req.url ?? '').split('?')[0] ?? ''];
    if (req.url === '/b.html' && late) {
      late = false;
      body = undefined;
    }
    res.writeHead(body === undefined ? 404 : 200, { 'content-type': (req.url ?? '').endsWith('.json') ? 'application/json' : 'text/html' });
    res.end(body ?? 'not found');
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', () => r()));
  const port = (server.address() as { port: number }).port;
  try {
    return await visit(`http://127.0.0.1:${port}/compare.html${hash}`, async (read) => {
      const state = await read<{
        names: string[]; phone: string; desktop: string; help: string; titles: string[];
        overflow: boolean; action: string; fallback?: string;
      }>(`(() => {
        const cards = [...document.querySelectorAll('.card')];
        const titles = cards.map(c => c.querySelector('iframe')?.contentDocument?.title || '');
        if (!cards.length || cards.some(c => c.querySelector('.choose').disabled)) return null;
        const grid = document.querySelector('.grid');
        return {names: cards.map(c => c.querySelector('h2').textContent), titles,
          phone: document.querySelector('[data-view=phone]').getAttribute('aria-pressed'),
          desktop: document.querySelector('[data-view=desktop]').getAttribute('aria-pressed'),
          help: document.querySelector('header .help').textContent, action: cards[0].querySelector('.choose').textContent,
          overflow: grid.scrollWidth > grid.clientWidth};
      })()`);
      if (selection) {
        await read(selection === 'mix' ? mixAC : `(document.querySelector('.choose').click(), true)`);
        state.fallback = await read<string>(`document.querySelector('#fallback.show input')?.value`);
      }
      return state;
    });
  } finally {
    server.closeAllConnections();
    server.close();
  }
}

type ReadPage = <T>(expression: string) => Promise<T>;

async function visit<T>(url: string, inspect: (read: ReadPage) => Promise<T>, width = 1180): Promise<T> {
  const debugPort = await new Promise<number>((r) => {
    const s = net.createServer().listen(0, '127.0.0.1', () => {
      const p = (s.address() as { port: number }).port;
      s.close(() => r(p));
    });
  });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-compare-'));
  const child = spawn(browser ?? '', ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', `--user-data-dir=${profile}`,
    `--remote-debugging-port=${debugPort}`, 'about:blank'], { stdio: 'ignore' });
  try {
    let wsUrl = '';
    for (let i = 0; i < 100 && !wsUrl; i++) {
      try {
        const list = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()) as Array<{ type: string; webSocketDebuggerUrl?: string }>;
        wsUrl = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl ?? '';
      } catch {
        /* not up yet */
      }
      if (!wsUrl) await new Promise((r) => setTimeout(r, 150));
    }
    const ws = new WebSocket(wsUrl);
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));
    let id = 0;
    const send = (method: string, params: Record<string, unknown> = {}): Promise<Record<string, unknown>> =>
      new Promise((resolve) => {
        const n = ++id;
        const onMessage = (ev: MessageEvent): void => {
          const msg = JSON.parse(String(ev.data)) as { id?: number; result?: Record<string, unknown> };
          if (msg.id !== n) return;
          ws.removeEventListener('message', onMessage);
          resolve(msg.result ?? {});
        };
        ws.addEventListener('message', onMessage);
        ws.send(JSON.stringify({ id: n, method, params }));
      });
    await send('Emulation.setDeviceMetricsOverride', { width, height: 820, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url });
    try {
      return await inspect(async <V>(expression: string): Promise<V> => {
        for (let i = 0; i < 80; i++) {
          const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
          if (r.exceptionDetails) assert.fail(JSON.stringify(r.exceptionDetails));
          const result = (r.result as { value?: V } | undefined)?.value;
          if (result != null) return result;
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        throw new Error('Timed out waiting for ' + expression);
      });
    } finally {
      ws.close();
    }
  } finally {
    await stopBrowser(child, profile);
  }
}

const one = [{ file: 'a.html', name: 'Alpha' }];
const three = [...one, { file: 'b.html', name: 'Beta' }, { file: 'c.html', name: 'Gamma' }];

test('three previews fit without horizontal scrolling and a late rough recovers, even without window.open', { skip }, async () => {
  const html = fs.readFileSync(page, 'utf8').replace('<head>', '<head><script>window.open = undefined</script>');
  const result = await open(three, '', html);
  assert.deepEqual(result.titles, ['A', 'B', 'C']);
  assert.equal(result.overflow, false);
  assert.match(result.action, /copy/i);
  assert.match(result.help, /paste/i);
});

test('an expired chooser offers the exact reply to paste rather than claiming it sent the choice', { skip }, async () => {
  const html = fs.readFileSync(page, 'utf8').replace('<head>', '<head><meta name="argus-chooser" content="connected">');
  const result = await open(one, '', html, 'single');
  assert.equal(result.fallback, 'Argus choice: A');
});

test('a standalone mix returns the same selection as the connected chooser, without a build instruction', { skip }, async () => {
  const html = fs.readFileSync(page, 'utf8').replace('<head>', `<head><script>
    Object.defineProperty(navigator, "clipboard", { value: undefined });
    document.execCommand = () => false;
  </script>`);
  const result = await open(three, '', html, 'mix');
  assert.equal(result.fallback, 'Argus choice: A+C');
});

test('choose does not publish a half-written set when direction C is missing', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-incomplete-'));
  try {
    fs.writeFileSync(path.join(dir, 'directions.json'), JSON.stringify(three));
    for (const d of three.slice(0, 2)) fs.writeFileSync(path.join(dir, d.file), `<p>${d.name}</p>`);
    const r = spawnSync(process.execPath, [path.join(root, 'skills', 'argus', 'scripts', 'choose.js'), dir], { encoding: 'utf8', timeout: 5000 });
    assert.equal(r.status, 1);
    assert.match(r.stderr, /c\.html/);
    assert.doesNotMatch(r.stdout, /http:|Argus choice:/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

async function choose(mix: boolean) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-choice-'));
  const roughs = path.join(dir, 'roughs');
  fs.mkdirSync(roughs);
  fs.writeFileSync(path.join(roughs, 'directions.json'), JSON.stringify(mix ? { surface: 'app', directions: three } : three));
  for (const d of three) {
    fs.writeFileSync(path.join(roughs, d.file), `<title>${d.name}</title><h1>${d.name}</h1>`);
    if (!mix) continue;
    const folder = path.join(roughs, 'previews', 'roughs-' + d.file[0]);
    fs.mkdirSync(folder, { recursive: true });
    const image = fs.readFileSync(path.join(root, 'src/test/fixtures/app-banner.png'));
    for (const width of [390, 1440]) fs.writeFileSync(path.join(folder, `shot-${width}.png`), image);
  }
  const proc = spawn(process.execPath, [path.join(root, 'bin', 'argus.js'), 'choose', roughs], { stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  proc.stdout.on('data', (chunk) => { log += chunk; });
  proc.stderr.on('data', (chunk) => { log += chunk; });
  const closed = once(proc, 'close');
  try {
    await Promise.race([once(proc.stdout, 'data'), closed]);
    const address = log.match(/http:\/\/127\.0\.0\.1:\d+\/\S*/)?.[0];
    assert.ok(address, log);
    const status = await visit(address, async (read) => {
      const state = await read<{ overflow: boolean; images: string[] }>(`(() => {
        if (document.querySelectorAll('.choose:enabled').length !== 3) return null;
        const images = [...document.querySelectorAll('img.still')].filter(img => img.offsetWidth && img.naturalWidth);
        return {overflow: document.documentElement.scrollWidth > innerWidth, images: images.map(img => img.src.split('/').pop())};
      })()`);
      assert.equal(state.overflow, false);
      if (mix) {
        assert.deepEqual(state.images, Array(3).fill('shot-390.png'));
        const desktop = await read<string[]>(`(() => {
          document.querySelector('[data-view=desktop]').click();
          return [...document.querySelectorAll('img.still')].filter(img => img.offsetWidth).map(img => img.src.split('/').pop());
        })()`);
        assert.deepEqual(desktop, Array(3).fill('shot-1440.png'));
        await read(mixAC);
      } else {
        await read(`(document.querySelectorAll('.choose')[1].click(), true)`);
      }
      const message = await read<string>(`(() => {
        const text = document.getElementById('status').textContent;
        return /sent|received|could not/i.test(text) ? text : null;
      })()`);
      assert.equal(await read(`document.querySelectorAll('.actions button:enabled, .actions input:enabled, #copyMix:enabled').length`), 0);
      return message;
    }, mix ? 375 : 1180);
    assert.match(status, /sent|received/i);
    assert.equal((await closed)[0], 0, log);
    return { status, picks: log.match(/^Argus choice: .*$/gm) };
  } finally {
    if (proc.exitCode === null) proc.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('choosing the second of three directions delivers B to the waiting command and confirms delivery', { skip, timeout: 30000 }, async () => {
  const { status, picks } = await choose(false);
  assert.match(status, /direction B/);
  assert.deepEqual(picks, ['Argus choice: B']);
});

test('the app chooser uses the checked phone and desktop images for all three cards and sends one mix', { skip, timeout: 30000 }, async () => {
  const { status, picks } = await choose(true);
  assert.match(status, /mix A\+C/);
  assert.deepEqual(picks, ['Argus choice: A+C']);
});

test('compare.html: a plain list in directions.json opens in the desktop view with the first-screen wording, as before', { skip }, async () => {
  const v = await open(one);
  assert.deepEqual(v.names, ['Alpha']);
  assert.equal(v.desktop, 'true');
  assert.equal(v.phone, 'false');
  assert.match(v.help, /its first screen, or for a tool or app its main working screen/);
});

test('compare.html: "surface": "app" opens in the phone view and speaks of the main screen', { skip }, async () => {
  const v = await open({ surface: 'app', directions: one });
  assert.deepEqual(v.names, ['Alpha']);
  assert.equal(v.phone, 'true');
  assert.equal(v.desktop, 'false');
  assert.match(v.help, /its main screen\./);
  assert.doesNotMatch(v.help, /first screen/);
  // The object form without "surface" lists the directions and changes nothing else.
  const plain = await open({ directions: one });
  assert.deepEqual(plain.names, ['Alpha']);
  assert.equal(plain.desktop, 'true');
  assert.match(plain.help, /first screen/);
  // #desktop in the address still wins.
  assert.equal((await open({ surface: 'app', directions: one }, '#desktop')).desktop, 'true');
});

test('compare.html: the inline list accepts the app object form as well as a plain list', { skip }, async () => {
  const html = fs.readFileSync(page, 'utf8');
  const slot = /\/\* argus:directions \*\/[\s\S]*?\/\* \/argus:directions \*\//;
  assert.equal(html.split('/* argus:directions */').length, 2, 'the inline list is where builders paste it, between its markers');
  assert.match(html, slot);
  const inline = (value: unknown): string => html.replace(slot, '/* argus:directions */ ' + JSON.stringify(value) + ' /* /argus:directions */');
  // No directions.json is served, as when the page is opened as a file.
  const app = await open(null, '', inline({ surface: 'app', directions: one }));
  assert.deepEqual(app.names, ['Alpha']);
  assert.equal(app.phone, 'true');
  assert.match(app.help, /its main screen\./);
  const plain = await open(null, '', inline(one));
  assert.deepEqual(plain.names, ['Alpha']);
  assert.equal(plain.desktop, 'true');
  assert.match(plain.help, /first screen/);
});

test('the choosing page loads every preview eagerly and asks shot.js --full for a tall viewport, so no card is blank in a full capture', () => {
  const html = fs.readFileSync(page, 'utf8');
  assert.match(html, /<meta name="argus-capture" content="tall">/);
  assert.match(html, /frame\.loading = "eager"/);
  assert.doesNotMatch(html, /loading\s*=\s*["']lazy/);
});

test('roughs and the choosing page live in .argus/roughs/, never among the site\'s own pages', () => {
  const html = fs.readFileSync(page, 'utf8');
  const directions = fs.readFileSync(path.join(root, 'skills', 'argus', 'references', 'directions.md'), 'utf8');
  assert.match(html, /\.argus\/roughs\/index\.html/);
  assert.match(directions, /Copy `assets\/compare\.html` to `\.argus\/roughs\/index\.html`/);
  assert.match(directions, /shot\.js \.argus\/roughs\/a\.html/);
  assert.doesNotMatch(directions, /`(work|roughs)\/[a-c]\.html/);
  // Roughs are built at the same time where the tool has subagents, each a few minutes of work.
  assert.match(directions, /at the same time when the tool has subagents/);
});
