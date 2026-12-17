/*
 * The habit rules and their exceptions, run through the shipped shot.js in a real browser.
 * Skipped when no Chrome-family browser is installed.
 */
import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { spawnSync } from 'node:child_process';
import { findBrowser } from '../scripts/shot';
import { RULES } from '../scripts/rules';

const root = path.join(__dirname, '..', '..');
const shot = path.join(root, 'skills', 'argus', 'scripts', 'shot.js');
const fixture = (name: string): string => path.join(root, 'src', 'test', 'fixtures', name);
const skip = findBrowser() ? false : 'no Chrome-family browser installed';

function run(file: string, ...args: string[]): string {
  const r = spawnSync(process.execPath, [shot, file, '--check', '--no-shots', '--widths', '1440', ...args], { encoding: 'utf8', timeout: 120000 });
  assert.match(r.stdout, /Check at 1440px/, r.stderr || r.stdout);
  assert.doesNotMatch(r.stdout, /rule \S+ could not run:/);
  return r.stdout;
}
const lines = (out: string, id: string): string[] => out.split('\n').filter((l) => l.endsWith('[' + id + ']'));
const habit = (out: string): string[] => lines(out, 'eyebrow').filter((l) => /^\s*P3/.test(l));
const tells = (hits: string[]): string[] => hits.map((l) => /^\s*tell\s+\w+#(\w+)/.exec(l)?.[1] ?? l);

function withPage(html: string, fn: (file: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-habits-'));
  try {
    fs.writeFileSync(path.join(dir, 'page.html'), html);
    fn(path.join(dir, 'page.html'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('habit rules are advisory, including the two decorative tells', () => {
  const r = (id: string) => RULES.find((x) => x.tool === 'check' && x.id === id);
  assert.equal(r('eyebrow')?.severity, 'P3');
  assert.equal(r('numbered-grid')?.severity, 'P3');
  assert.equal(r('motionless-page')?.severity, 'P2');
  for (const id of ['button-arrow', 'decorative-dot']) assert.equal(r(id)?.severity, 'tell', id);
  for (const id of ['eyebrow', 'numbered-grid', 'motionless-page', 'button-arrow', 'decorative-dot', 'heading-voice']) assert.equal(r(id)?.tier, 'advisory', id);
  const faults = fs.readFileSync(path.join(root, 'skills', 'argus', 'references', 'faults.md'), 'utf8');
  assert.match(faults, /The habitual set/);
});

test('repeated labels and a numbered grid report once each; a static page needs no motion by default', { skip }, () => {
  const out = run(fixture('habits-faults.html'));
  assert.equal(habit(out).length, 1, out);
  assert.match(habit(out)[0]!, /4 of 4 section headings have a small label directly above them.*Drop them unless/);
  assert.equal(lines(out, 'numbered-grid').length, 1, out);
  assert.match(lines(out, 'numbered-grid')[0]!, /4 equal cards numbered 01, 02, 03, 04/);
  assert.deepEqual(lines(out, 'motionless-page'), []);
});

test('no habit rule reports on the clean page', { skip }, () => {
  const out = run(fixture('habits-good.html'));
  assert.deepEqual(habit(out), []);
  for (const id of ['numbered-grid', 'motionless-page', 'button-arrow', 'decorative-dot', 'heading-voice']) assert.deepEqual(lines(out, id), [], id);
});

test('eyebrow: point out a redundant pill above the main heading once, but keep working links, labels and status', { skip }, () => {
  withPage(`<!doctype html><style>
    .tag { display:inline-flex; background:#e4e5f1; border-radius:999px; padding:4px 13px; font:14px/1.4 system-ui }
    .line { display:block; margin:0; font-size:15px }
    h1 { margin:12px 0 8px; font-size:32px }
    .border { border:1px solid; background:transparent }
  </style><main>
    <span class="tag" id="opening">Introducing</span><h1>Plan a better shift</h1>
    <div><span class="tag border" id="wrapped">New feature</span></div><h1>Check the rota</h1>
    <span class="tag" id="caps">DISCOVER</span><h1>See who is free</h1>
    <span class="line">Made in Leeds</span><h1>For local cafés</h1>
    <a href="#schedule" class="tag">View changes</a><h1 id="schedule">Next week</h1>
    <span class="tag"><button>View plans</button></span><h1>Choose a plan</h1>
    <span class="tag" role="status">Bookings open</span><h1>Summer trips</h1>
    <time class="tag">Sat 19 December</time><h1>Departure dates</h1>
    <span class="tag" style="display:none">Invisible</span><h1>Final heading</h1>
    <span class="tag">Details</span><h2>Second heading</h2>
    <a class="tag" href="#schedule">READ ON</a><h2>Programme</h2>
    <span class="tag" role="status">CLOSED</span><h2>Enrolment</h2>
    <time class="tag">SATURDAY</time><h2>First session</h2>
  </main>`, (file) => {
    const reports = lines(run(file), 'eyebrow');
    assert.deepEqual(tells(reports), ['opening', 'wrapped', 'caps']);
    assert.ok(reports.every(line => /badge|pill/i.test(line)), reports.join('\n'));
    assert.deepEqual(lines(run(file, '--app'), 'eyebrow').filter(line => /badge|pill/i.test(line)), []);
  });
});

test('motionless-page: only an explicit moment or showpiece calls for motion, never under reduced motion', { skip }, () => {
  const base = fs.readFileSync(fixture('habits-faults.html'), 'utf8');
  withPage(base.replace('<html lang="en">', '<html lang="en" data-argus-motion="still">'), (file) => {
    assert.deepEqual(lines(run(file), 'motionless-page'), []);
  });
  const moment = base.replace('<html lang="en">', '<html lang="en" data-argus-motion="moment">');
  withPage(moment, (file) => {
    const hits = lines(run(file), 'motionless-page');
    assert.equal(hits.length, 1);
    assert.match(hits[0]!, /data-argus-motion="moment".*colour change/);
    assert.deepEqual(lines(run(file, '--reduced-motion'), 'motionless-page'), []);
  });
  const reducedOnly = base.replace('<body>', '<body data-argus-motion="showpiece">')
    .replace('</style>', '@media (prefers-reduced-motion: reduce) { .button { transition: opacity .2s; } }</style>');
  withPage(reducedOnly, (file) => assert.equal(lines(run(file), 'motionless-page').length, 1));
  // A reveal written as a transition on transform counts as motion.
  withPage(moment.replace('</style>', '.card { transition: transform .3s ease-out; } .card:hover { transform: translateY(-4px); }</style>'), (file) => {
    assert.deepEqual(lines(run(file), 'motionless-page'), []);
  });
});

test('button-arrow: visible glyphs, generated arrows and named icons on labelled actions, not navigation or state', { skip }, () => {
  withPage(`<!doctype html><meta charset="utf-8"><style>
    .cta { display:inline-flex; padding:12px; background:#223; color:white }
    .cta::after, .hidden::before { content:" ↗" } .hidden::before { display:none }
    .sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }
  </style>
  <button id="glyph">Book a visit <span aria-hidden="true">→</span></button>
  <a id="pseudo" class="cta" href="#visit">Join the list</a>
  <button id="icon"><span>Get started</span><svg class="lucide lucide-arrow-right" width="16" height="16" aria-hidden="true"><path stroke="black" d="M1 8h14m-6-6 6 6-6 6"/></svg></button>
  <div id="font" role="button">Try a sample <span class="material-symbols-outlined">arrow_forward</span></div>
  <a id="outline" style="border:1px solid; padding:12px" href="/visit">See prices ➜</a>
  <button aria-label="Open gallery"><span class="sr">Gallery</span>→</button>
  <button>← Back</button><button>Next slide →</button><button aria-expanded="false">Details →</button>
  <a class="cta" href="https://example.org/visit">Partner site</a><a class="cta" download href="/list">Download</a>
  <a href="#visit">Footnote →</a><button>Oslo <span>→</span> Bergen</button>
  <button role="switch" aria-checked="false">Autoplay →</button>
  <button class="hidden">No arrow</button><button>Hidden mark <span hidden>→</span></button>
  <button>Save <svg width="16" height="16"><circle cx="8" cy="8" r="4"/></svg></button>
  <p id="visit">Visit</p>`, (file) => {
    const hits = lines(run(file), 'button-arrow');
    assert.deepEqual(tells(hits), ['glyph', 'pseudo', 'icon', 'font', 'outline']);
    assert.match(hits[0]!, /[Dd]rop the arrow.*direction/);
  });
});

test('decorative-dot: glowing and pulsing marks beside short copy, not plain bullets, status or controls', { skip }, () => {
  withPage(`<!doctype html><meta charset="utf-8"><style>
    .dot, .badge::before, .tail::after { content:""; display:inline-block; width:8px; height:8px; border-radius:50%; background:teal }
    .glow, .badge::before { box-shadow:0 0 8px teal }
    @keyframes pulse { 50% { opacity:.4 } }
    @keyframes turn { to { transform:rotate(360deg) } }
    .pulse, .tail::after { animation:pulse 2s infinite }
    .far::before { margin-right:300px }
    .spot::before { content:"●"; text-shadow:0 0 6px teal }
  </style>
  <p id="glow"><i aria-hidden="true" class="dot glow"></i> Made in Bergen</p>
  <p id="pulse"><span class="dot pulse"></span> <span>For independent studios</span></p>
  <p id="before" class="badge">The new collection</p><p id="after" class="tail">Our approach</p>
  <p id="glyph" class="spot">A fresh release</p>
  <p class="badge" role="status">Synchronising changes</p><p class="tail" aria-live="polite">Saving</p>
  <p><i class="dot glow"></i> Online</p><p class="badge">All systems operational</p>
  <p><i aria-label="Away" class="dot glow"></i> Alice</p><p><i title="Busy" class="dot glow"></i> Ben</p>
  <p class="badge">Status: Ready</p><p><i class="dot" style="animation:turn 2s infinite"></i> Rotating</p>
  <label class="badge"><input type="radio">Standard</label><button role="switch" class="badge">Hints</button>
  <ul><li class="badge">List item</li></ul><p><i class="dot"></i> Plain marker</p>
  <p><i class="dot glow" style="border-radius:0"></i> Square</p><p><i class="dot pulse" style="display:none"></i> Hidden</p>
  <p><i class="dot glow" style="margin-right:300px"></i> Far away</p><p class="badge far">Also far away</p>
  <p class="badge">A whole paragraph of running text, long enough to be a different case from a short badge or label.</p>`, (file) => {
    const out = run(file);
    const hits = lines(out, 'decorative-dot');
    assert.deepEqual(tells(hits), ['glow', 'pulse', 'before', 'after', 'glyph']);
    assert.match(hits[0]!, /[Dd]rop the dot.*status/);
    assert.match(lines(out, 'reduced-motion')[0]!, /^\s*P1/);
  });
});

test('heading-voice: an isolated italic word prompts a second look, not a citation, wordmark or whole italic heading', { skip }, () => {
  withPage(`<!doctype html><style>h1,h2 { font-size:42px } .wordmark { font-style:italic }</style>
  <h1>Tools that <em>just</em> work</h1>
  <h2>Reading <cite>North Sea</cite> together</h2>
  <h2>Designed by <span class="wordmark">Halden</span></h2>
  <h2><i>A whole heading in italics</i></h2><p>Use <em>emphasis</em> in prose.</p>`, (file) => {
    const hits = lines(run(file), 'heading-voice');
    assert.equal(hits.length, 1);
    assert.match(hits[0]!, /^\s*P3\s+h1 .*1 heading.*italic.*citation.*brand/);
  });
});

test('numbered-grid: steps stacked in one column, or cards whose numbers are not a count from 1, are not reported', { skip }, () => {
  const base = fs.readFileSync(fixture('habits-faults.html'), 'utf8');
  withPage(base.replace('grid-template-columns: repeat(4, 1fr)', 'grid-template-columns: 1fr'), (file) => {
    assert.deepEqual(lines(run(file), 'numbered-grid'), []);
  });
  withPage(base.replace('>01<', '>12<').replace('>02<', '>40<').replace('>03<', '>7<').replace('>04<', '>3<'), (file) => {
    assert.deepEqual(lines(run(file), 'numbered-grid'), []);
  });
});
