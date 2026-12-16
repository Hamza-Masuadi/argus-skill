/*
 * Names the browser every *-browser test runs in (its path and the version it reports), once, in the
 * test output, so a failure on another machine or on CI can be traced to the browser behind it.
 * Skipped when no Chrome-family browser is installed, as the browser tests are.
 */
import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as net from 'node:net';
import * as os from 'node:os';
import * as path from 'node:path';
import { spawn } from 'node:child_process';
import { findBrowser, stopBrowser } from '../scripts/shot';

const browser = findBrowser();
const skip = browser ? false : 'no Chrome-family browser installed';

test('prefer the newest installed windowless shell, but never override ARGUS_BROWSER', (t) => {
  const cache = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-browser-cache-'));
  const original = { ...process.env };
  t.after(() => {
    process.env = original;
    fs.rmSync(cache, { recursive: true, force: true });
  });
  process.env.PLAYWRIGHT_BROWSERS_PATH = cache;
  delete process.env.ARGUS_BROWSER;
  const platform = process.platform === 'darwin' ? `mac-${process.arch === 'arm64' ? 'arm64' : 'x64'}` : process.platform === 'win32' ? 'win64' : 'linux64';
  const binary = process.platform === 'win32' ? 'chrome-headless-shell.exe' : 'chrome-headless-shell';
  const install = (revision: number) => {
    const dir = path.join(cache, `chromium_headless_shell-${revision}`, `chrome-headless-shell-${platform}`);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, binary);
    fs.writeFileSync(file, '', { mode: 0o755 });
    return file;
  };
  const old = install(999);
  const latest = install(1001);
  fs.mkdirSync(path.join(cache, 'chromium_headless_shell-1002'));
  assert.equal(findBrowser(), latest);
  process.env.HOME = cache;
  process.env.XDG_CACHE_HOME = cache;
  process.env.LOCALAPPDATA = cache;
  process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(cache, 'empty');
  const fallback = path.join(cache, process.platform === 'darwin' ? 'Library/Caches' : '', 'ms-playwright');
  const revision = 'chromium_headless_shell-1001';
  fs.mkdirSync(fallback, { recursive: true });
  fs.renameSync(path.join(cache, revision), path.join(fallback, revision));
  assert.equal(findBrowser(), path.join(fallback, path.relative(cache, latest)));
  process.env.ARGUS_BROWSER = old;
  assert.equal(findBrowser(), old);
});

test('the browser the browser tests use starts headless and reports its version', { skip }, async (t) => {
  const port = await new Promise<number>((r) => {
    const s = net.createServer().listen(0, '127.0.0.1', () => {
      const p = (s.address() as { port: number }).port;
      s.close(() => r(p));
    });
  });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-info-'));
  const child = spawn(browser ?? '', ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
  try {
    let info: { Browser?: string; 'User-Agent'?: string } = {};
    for (let i = 0; i < 100 && !info.Browser; i++) {
      try {
        info = (await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()) as typeof info;
      } catch {
        if (child.exitCode !== null) break;
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    const line = `browser: ${browser} (${info.Browser ?? 'did not report a version'})` + (process.env['ARGUS_BROWSER'] ? ', chosen by ARGUS_BROWSER' : '');
    t.diagnostic(line);
    console.log('# ' + line);
    assert.ok(info.Browser, 'the browser started headless and answered on its debugging port');
  } finally {
    await stopBrowser(child, profile);
  }
});
