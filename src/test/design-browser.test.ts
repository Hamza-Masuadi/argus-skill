/*
 * The design rules (faults of finish: sizes and radii from no system, small running text, twin
 * faces, a crowded first screen), run through the shipped shot.js in a real browser on two
 * fixtures: a page with those faults, where every rule must report, and a finished page, where
 * none may. Skipped when no Chrome-family browser is installed.
 */
import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { spawnSync } from 'node:child_process';
import { findBrowser, encodePng } from '../scripts/shot';
import { RULES } from '../scripts/rules';

const root = path.join(__dirname, '..', '..');
const shot = path.join(root, 'skills', 'argus', 'scripts', 'shot.js');
const fixture = (name: string): string => path.join(root, 'src', 'test', 'fixtures', name);
const skip = findBrowser() ? false : 'no Chrome-family browser installed';

const DESIGN = ['type-untokened-sizes', 'type-small-body', 'type-twin-faces', 'radius-sprawl', 'hero-crowded'];
/** Rules removed because they punished a legitimate style (a calm page, a split hero, a soft card, an off-white ground). */
const REMOVED = [
  'type-timid-display', 'type-loose-display', 'type-default-face', 'flat-tonal-range', 'house-ground', 'card-shadow-everywhere',
  'gradient-as-material', 'hero-boxed-photo', 'no-overlap', 'boxed-everything', 'callout-left-border', 'hover-lift-default',
  'hover-scale-default', 'hover-one-note', 'reveal-one-note', 'still-page', 'warm-default-ground',
];

function run(...args: string[]): string {
  const r = spawnSync(process.execPath, [shot, ...args], { encoding: 'utf8', timeout: 120000 });
  return r.stdout;
}
const lines = (out: string, ruleId: string): string[] => out.split('\n').filter((l) => l.endsWith('[' + ruleId + ']'));

/** Write a page next to copies of the fixture picture and font, run fn on it, and clean up. */
function withPage(html: string, fn: (file: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'argus-design-'));
  try {
    for (const name of ['app-banner.png', 'face.woff2']) fs.copyFileSync(fixture(name), path.join(dir, name));
    fs.writeFileSync(path.join(dir, 'page.html'), html);
    fn(path.join(dir, 'page.html'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('the design rules are in the catalogue with an Argus basis naming their reference, at P3; the style rules are gone', () => {
  for (const id of DESIGN) {
    const rule = RULES.find((r) => r.tool === 'check' && r.id === id);
    assert.ok(rule, id);
    assert.match(rule.basis, /^Argus (type|colour|heroes|first-screen|layout|motion)\.md$/, id);
    assert.equal(rule.severity, 'P3', id);
  }
  for (const id of REMOVED) assert.equal(RULES.find((r) => r.id === id), undefined, id);
  // The old count of sizes is replaced by type-untokened-sizes.
  assert.equal(RULES.find((r) => r.id === 'many-type-sizes'), undefined);
});

test('every design rule reports on a page with faults of finish, with what it measured', { skip }, () => {
  const out = run(fixture('design-faults.html'), '--check', '--no-shots', '--widths', '1440');
  for (const id of DESIGN) assert.ok(lines(out, id).length >= 1, id + ' did not report:\n' + out);
  const one = (id: string): string => lines(out, id)[0] ?? '';
  assert.match(one('type-untokened-sizes'), /Headings come in 5 mid sizes \(28, 32, 40, 48, 56-60px\)/);
  assert.match(one('type-small-body'), /100% of the running text is under 16px \(14px\)/);
  assert.match(one('type-twin-faces'), /These two faces look alike: inter \(display\) and body sans \(body\) are both sans faces/);
  assert.equal(lines(out, 'radius-sprawl').length, 1);
  assert.match(one('radius-sprawl'), /4 different corner radii are in repeated use \(4px, 8px, 12px, 20px/);
  assert.match(one('hero-crowded'), /holds about (\d{2}|[7-9]) separate groups/);
  // The page's off-white ground, soft card shadows, boxed photograph beside the headline, lifting
  // buttons and one reveal are a style, not faults: nothing reports them.
  for (const id of REMOVED) assert.deepEqual(lines(out, id), [], id);
  // All prompts: the page still has no broken or likely problems from them.
  assert.match(out, /Check at 1440px: 0 broken \(P0\), 0 likely problems \(P1\)/);
});

test('no design rule reports on a finished page', { skip }, () => {
  const out = run(fixture('design-good.html'), '--check', '--no-shots', '--widths', '1440');
  assert.match(out, /Check at 1440px/);
  for (const id of DESIGN) assert.deepEqual(lines(out, id), [], id);
});

test('the design rules run at 1024px and wider only, and not with --app', { skip }, () => {
  const narrow = run(fixture('design-faults.html'), '--check', '--no-shots', '--widths', '390');
  const app = run(fixture('design-faults.html'), '--check', '--no-shots', '--widths', '1440', '--app');
  for (const id of DESIGN) {
    assert.deepEqual(lines(narrow, id), [], id + ' at 390');
    assert.deepEqual(lines(app, id), [], id + ' with --app');
  }
});

test('hero-crowded counts a booking form, or the card holding it, as one group', { skip }, () => {
  const field = (label: string, type = 'text'): string => `<label>${label} <input name="${label.toLowerCase().replace(/\W+/g, '-')}" type="${type}"></label>`;
  const form = `<form class="card" action="#"><h2>Book a service</h2>${field('Your name')}${field('Your email', 'email')}${field('Phone', 'tel')}${field('Bike make')}${field('Preferred day', 'date')}` +
    `<label>Service <select name="service"><option>Full service</option><option>Safety check</option></select></label><button type="submit">Book</button></form>`;
  const page = (inner: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Booking</title><link rel="icon" href="data:,">
<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}header{padding:18px 64px}main{display:grid;grid-template-columns:1fr 1fr 420px;gap:48px;padding:24px 64px;min-height:820px;align-items:start}
h1{font-size:56px;line-height:1.05;margin:0 0 20px}h2{font-size:22px;margin:0}.card{display:grid;gap:20px;padding:28px;background:#f1efe9;border-radius:6px}
label{display:grid;gap:4px;font-size:16px}input,select{height:40px;font:inherit}button{height:44px;font:inherit}img{width:100%;height:560px;object-fit:cover}</style></head>
<body><header><strong>Spoke and Chain</strong></header><main><div><h1>Your bike back in five days.</h1><p>A full service at the canal workshop, price agreed first.</p></div>
<img src="app-banner.png" width="600" height="60" alt="A bike on a stand">${inner}</main>
<section style="padding:64px;min-height:900px"><h2>How a service works</h2><p>Drop the bike off, we call with a fixed price, you collect it within five working days.</p></section></body></html>`;
  withPage(page(form), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.match(out, /Check at 1440px/);
    assert.deepEqual(lines(out, 'hero-crowded'), [], out);
  });
  // The same fields loose on the page, with no form or card around them, are still counted one by one.
  withPage(page(form.replace('<form class="card" action="#">', '<div>').replace('</form>', '</div>').replace(/<label>/g, '<label style="margin-bottom:24px">')), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.equal(lines(out, 'hero-crowded').length, 1, out);
  });
});

test('each design rule falls silent when its one fault is fixed', { skip }, () => {
  const base = fs.readFileSync(fixture('design-faults.html'), 'utf8');
  const fixes: Record<string, (html: string) => string> = {
    'type-small-body': (h) => h.replace('.story p { font-size: 14px;', '.story p { font-size: 18px;'),
    // One family for both roles.
    'type-twin-faces': (h) => h.replace('font: 18px/1.5 "Body Sans", sans-serif', 'font: 18px/1.5 "Inter", sans-serif'),
  };
  withPage(Object.values(fixes).reduce((h, fix) => fix(h), base), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.match(out, /Check at 1440px/);
    for (const id of Object.keys(fixes)) assert.deepEqual(lines(out, id), [], id);
  });
});

test('hero-video: a looping video that plays by itself reports sound, playsinline, poster and pause; a finished one reports nothing', { skip }, () => {
  const bad = lines(run(fixture('video-hero.html'), '--check', '--no-shots', '--widths', '1440'), 'hero-video');
  assert.ok(bad.some((l) => /^P1 .*with sound on/.test(l.trim())), bad.join('\n'));
  assert.ok(bad.some((l) => /^P1 .*no pause control/.test(l.trim())), bad.join('\n'));
  assert.ok(bad.some((l) => /^P2 .*no playsinline .* and no poster/.test(l.trim())), bad.join('\n'));
  const good = lines(run(fixture('video-hero-good.html'), '--check', '--no-shots', '--widths', '1440'), 'hero-video');
  assert.deepEqual(good, []);
});

test('hero-wordy: a first screen of paragraphs reports at P3; a statement, a line and the action, or one large type-led statement, do not', { skip }, () => {
  const rule = RULES.find((r) => r.tool === 'check' && r.id === 'hero-wordy');
  assert.ok(rule && rule.severity === 'P3' && /composure\.md/.test(rule.basis));
  const para = 'The workshop on the canal takes bikes of every make and age, and every service starts with a call to agree the price before any work begins, so nothing on the bill is a surprise when you collect.';
  const page = (hero: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Workshop</title><link rel="icon" href="data:,">
<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}header{padding:18px 64px}main{padding:48px 64px;min-height:820px;max-width:1100px}h1{font-size:56px;line-height:1.05;margin:0 0 20px}.big{font-size:120px;line-height:1}</style></head>
<body><header><strong>Spoke and Chain</strong> <a href="#book">Book</a></header><main>${hero}</main><section style="padding:64px;min-height:900px"><h2>How a service works</h2><p>${para}</p></section></body></html>`;
  withPage(page(`<h1>Your bike back in five days.</h1><p>${para}</p><p>${para}</p><p>${para}</p><p>${para}</p><a id="book" href="#">Book a service</a>`), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.equal(lines(out, 'hero-wordy').length, 1, out);
    assert.match(lines(out, 'hero-wordy')[0] ?? '', /carries about \d+ words/);
  });
  withPage(page(`<h1>Your bike back in five days.</h1><p>A full service at the canal workshop, price agreed first.</p><a id="book" href="#">Book a service</a>`), (file) => {
    assert.deepEqual(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'hero-wordy'), []);
  });
  withPage(page(`<p class="big">Ride on Monday. Fixed by Friday.</p><a id="book" href="#">Book a service</a>`), (file) => {
    assert.deepEqual(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'hero-wordy'), []);
  });
  // Labels inside an SVG drawing, and a price list that is itself the hero, are not paragraphs to cut.
  const labels = Array.from({ length: 60 }, (_, i) => `<text x="${(i % 10) * 90}" y="${20 + Math.floor(i / 10) * 40}">gear ${i} ratio</text>`).join('');
  withPage(page(`<h1>Your bike back in five days.</h1><svg width="900" height="260" role="img" aria-label="Drivetrain diagram">${labels}</svg><a id="book" href="#">Book a service</a>`), (file) => {
    assert.deepEqual(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'hero-wordy'), []);
  });
  const rows = Array.from({ length: 12 }, (_, i) => `<li style="display:flex;justify-content:space-between;border-top:1px solid #ccc;padding:10px 0"><span>Service number ${i} with brakes, gears and a wash</span><span>£${40 + i * 5}</span></li>`).join('');
  withPage(page(`<h1>Prices.</h1><ul style="list-style:none;padding:0;margin:0;width:900px">${rows}</ul><a id="book" href="#">Book a service</a>`), (file) => {
    assert.deepEqual(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'hero-wordy'), []);
  });
});

test('hero-split: words as a column beside or over a picture report at P3; words above a picture, a short cover line, or a form beside the headline do not', { skip }, () => {
  const rule = RULES.find((r) => r.tool === 'check' && r.id === 'hero-split');
  assert.ok(rule && rule.severity === 'P3' && rule.tier === 'advisory' && /heroes\.md/.test(rule.basis));
  const page = (hero: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Clinic</title><link rel="icon" href="data:,">
<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}header{padding:18px 64px}h1{font-size:72px;line-height:1.05;margin:0 0 20px}.hero{position:relative;height:820px;overflow:hidden}img{display:block;object-fit:cover}</style></head>
<body><header><strong>Harbour Clinic</strong> <a href="#book">Book</a></header>${hero}<section style="padding:64px;min-height:900px"><h2>What a first visit covers</h2><p>An hour with a senior doctor, your reports read beforehand.</p></section></body></html>`;
  const words = '<h1>Care that sends you home each evening.</h1><p>Treatment in a quiet private suite, planned by a senior doctor.</p><a id="book" href="#">Book a consultation</a>';
  const fires = (hero: string, yes: boolean): void => withPage(page(hero), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.equal(lines(out, 'hero-split').length, yes ? 1 : 0, out);
    if (yes) assert.match(lines(out, 'hero-split')[0]!, /Keep the split if/);
  });
  // Two columns: words left, picture right.
  fires(`<div class="hero" style="display:grid;grid-template-columns:1fr 1fr"><div style="padding:120px 64px">${words}</div><img src="app-banner.png" alt="The suite" style="width:100%;height:820px"></div>`, true);
  // A full picture with the words as a column in its right half.
  fires(`<div class="hero"><img src="app-banner.png" alt="The suite" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:58%;top:140px;width:36%">${words}</div></div>`, true);
  // Words across the top, the picture as a band below.
  fires(`<div style="padding:64px;text-align:center">${words}</div><img src="app-banner.png" alt="The suite" style="width:100%;height:420px">`, false);
  // A short cover line low on a full picture.
  fires(`<div class="hero"><img src="app-banner.png" alt="The suite" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:64px;bottom:48px;width:40%"><h1 style="font-size:44px;margin:0">Home each evening.</h1><a id="book" href="#">Book a consultation</a></div></div>`, false);
  // A form beside the headline is the case a split answers.
  fires(`<div class="hero" style="display:grid;grid-template-columns:1fr 1fr"><div style="padding:120px 64px">${words}</div><form style="height:500px;margin:80px 64px;background:url(app-banner.png)"><label>Name <input name="n"></label><button>Send</button></form></div>`, false);
});

test('pinned-steps: a stage pinned for a screen or more reports once at P3; a page of plain sections does not', { skip }, () => {
  const rule = RULES.find((r) => r.tool === 'check' && r.id === 'pinned-steps');
  assert.ok(rule && rule.severity === 'P3' && rule.tier === 'advisory' && /motion\.md/.test(rule.basis));
  const page = (body: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Clinic</title><link rel="icon" href="data:,">
<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}header{padding:18px 64px}h1{font-size:72px;line-height:1.05;margin:0}section{padding:64px}</style></head>
<body><header><strong>Harbour Clinic</strong> <a href="#book">Book</a></header><section style="min-height:700px"><h1>Care that sends you home each evening.</h1><a id="book" href="#">Book a consultation</a></section>${body}</body></html>`;
  const steps = ['10am, you arrive', 'Morning, you meet your doctor', 'Through the day, treatment', 'By 6pm, you go home'].map((t) => `<div style="height:600px"><h3>${t}</h3><p>What happens, in a sentence.</p></div>`).join('');
  withPage(page(`<section style="display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:start"><div style="position:sticky;top:40px;height:520px;background:#eee"><h2>Your day</h2></div><div>${steps}</div></section>`), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.equal(lines(out, 'pinned-steps').length, 1, out);
    assert.match(lines(out, 'pinned-steps')[0] ?? '', /stays pinned for about \d+px/);
  });
  withPage(page(`<section><h2>Your day</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px">${steps.replace(/height:600px/g, 'height:260px')}</div></section>`), (file) => {
    assert.deepEqual(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'pinned-steps'), []);
  });
});

test('pinned-steps: an ordinary sticky header is never a pinned scene, however it is built', { skip }, () => {
  const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Clinic</title><link rel="icon" href="data:,">
<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}h1{font-size:72px;line-height:1.05;margin:0}section{padding:64px;min-height:900px}</style></head><body>`;
  const sections = `<main><section><h1>Care that sends you home each evening.</h1><a href="#two">Book a consultation</a></section>` +
    ['Two', 'Three', 'Four', 'Five'].map((t, i) => `<section id="${i ? '' : 'two'}"><h2>${t}</h2><p>What happens, in a sentence.</p></section>`).join('') + `</main><footer><p>Harbour Clinic</p></footer>`;
  const bar = '<strong>Harbour Clinic</strong> <a href="#two">Book</a>';
  // A menu kept in the flow and hidden until opened: the bar's box is tall, what shows is 72px.
  const menu = '<div class="menu" style="height:420px;visibility:hidden;opacity:0"><a href="#two">Treatments</a></div>';
  const cases: Record<string, string> = {
    'a sticky <header>': `<header style="position:sticky;top:0;height:72px;padding:0 64px;background:#fff">${bar}</header>${sections}`,
    'a sticky header inside a wrapper div': `<div class="page"><header style="position:sticky;top:0;height:64px;padding:0 64px;background:#fff">${bar}</header>${sections}</div>`,
    'a sticky body > div bar': `<div class="topbar" style="position:sticky;top:0;height:68px;padding:0 64px;background:#fff">${bar}</div>${sections}`,
    // Inside an app root (body > div#root), the bar's block is the whole page: these two used to report.
    'a sticky bar with a hidden in-flow menu, in an app root': `<div id="root"><div class="topbar" style="position:sticky;top:0;z-index:5"><div style="height:72px;padding:0 64px">${bar}</div>${menu}</div>${sections}</div>`,
    'a sticky wrapper holding the header and a hidden menu, in an app root': `<div id="root"><div class="site-top" style="position:sticky;top:0;z-index:5"><header style="height:72px;padding:0 64px">${bar}</header>${menu}</div>${sections}</div>`,
  };
  for (const [name, body] of Object.entries(cases)) {
    withPage(head + body + '</body></html>', (file) => {
      const out = run(file, '--check', '--no-shots', '--widths', '1440');
      assert.match(out, /Check at 1440px/, name + ': the check ran\n' + out);
      assert.deepEqual(lines(out, 'pinned-steps'), [], name);
    });
  }
});

const HEAD = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>T</title><link rel="icon" href="data:,">';

test('hero-crowded counts only what a visitor can see: five visible groups and eight transparent, hidden or clipped captions do not fire', { skip }, () => {
  const hidden = ['opacity:0', 'visibility:hidden', 'clip-path:inset(50%)', 'clip-path:circle(0)', 'clip:rect(0 0 0 0)', 'opacity:0.01', 'opacity:0', 'clip-path:inset(0 0 100% 0)'];
  const page = (style: (i: number) => string): string => HEAD + `<style>body{margin:0;font:18px/1.5 Georgia,serif;color:#1c1b1a;background:#fff}h1{font-size:64px;margin:0}main{position:relative;height:900px}</style></head>
<body><main><h1 style="position:absolute;left:64px;top:40px">Five groups here.</h1><p style="position:absolute;left:64px;top:160px">One line of copy.</p>
<a href="#" style="position:absolute;left:64px;top:240px">Start</a><p style="position:absolute;left:900px;top:40px">Proof from someone.</p><p style="position:absolute;left:900px;top:240px">Another note.</p>` +
    hidden.map((_, i) => `<figcaption style="position:absolute;left:${40 + (i % 4) * 330}px;top:${380 + Math.floor(i / 4) * 200}px;${style(i)}">Caption number ${i} with words</figcaption>`).join('') +
    '</main><section style="min-height:900px"><h2>Next</h2><p>More.</p></section></body></html>';
  withPage(page((i) => hidden[i]!), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '1440');
    assert.match(out, /Check at 1440px/);
    assert.deepEqual(lines(out, 'hero-crowded'), [], out);
  });
  // The same captions shown: thirteen groups, and the rule fires.
  withPage(page(() => ''), (file) => {
    assert.match(lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'hero-crowded')[0] ?? '', /holds about 13 separate groups/);
  });
});

test('overflow-source leaves out pictures inside a sideways scroll row or a clipping box, and names the element that widens the page', { skip }, () => {
  const page = (extra: string): string => HEAD + `<style>body{margin:0;font:18px/1.5 Georgia,serif}.row{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory}
.row img{flex:0 0 300px;height:200px;scroll-snap-align:start;background:#ccc}.clip{overflow:hidden}.clip div{width:800px;height:40px;background:#eee}</style></head>
<body><h1>Rows</h1><div class="row"><img id="p1" alt="a" width="300" height="200"><img id="p2" alt="b" width="300" height="200"><img id="p3" alt="c" width="300" height="200"></div>
<div class="clip"><div id="inclip">clipped</div></div>${extra}</body></html>`;
  withPage(page('<div id="culprit" style="width:529px;height:40px">x</div>'), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '390');
    assert.match(lines(out, 'page-overflow')[0] ?? '', /Page is 529px wide in a 390px viewport/, out);
    const sources = lines(out, 'overflow-source');
    assert.equal(sources.length, 1, out);
    assert.match(sources[0]!, /div#culprit "x"\s+Extends to 529px/);
  });
  // A scroll row that is itself too wide is the source, not the pictures inside it.
  withPage(page('<div class="row" id="widerow" style="width:529px"><img alt="d" width="300" height="200"><img alt="e" width="300" height="200"></div>'), (file) => {
    const sources = lines(run(file, '--check', '--no-shots', '--widths', '390'), 'overflow-source');
    assert.equal(sources.length, 1, sources.join('\n'));
    assert.match(sources[0]!, /div#widerow/);
  });
  // Without the fault, the scroll row alone does not widen the page.
  withPage(page(''), (file) => {
    const out = run(file, '--check', '--no-shots', '--widths', '390');
    assert.match(out, /Check at 390px/);
    assert.deepEqual(lines(out, 'page-overflow'), [], out);
    assert.deepEqual(lines(out, 'overflow-source'), [], out);
  });
});

test('image-oversized reports a shared file once, and not a picture cropped to fill a band that uses its full height', { skip }, () => {
  const png = (w: number, h: number): Buffer => encodePng({ width: w, height: h, channels: 3, data: Buffer.alloc(w * h * 3, 0x88) });
  const page = HEAD + `<style>body{margin:0;font:18px/1.5 Georgia,serif}img{display:block}</style></head><body><h1>Roughs</h1>
<img src="shot.png" alt="A" width="400" height="250"><img src="shot.png" alt="B" width="400" height="250"><img src="shot.png" alt="C" width="400" height="250">
<img src="band.png" alt="D" style="width:1000px;height:400px;object-fit:cover"></body></html>`;
  withPage(page, (file) => {
    fs.writeFileSync(path.join(path.dirname(file), 'shot.png'), png(1440, 900));
    // 2600 wide is 2.6 times the 1000px box, but its 800px height is only twice the 400px band it fills.
    fs.writeFileSync(path.join(path.dirname(file), 'band.png'), png(2600, 800));
    const found = lines(run(file, '--check', '--no-shots', '--widths', '1440'), 'image-oversized');
    assert.equal(found.length, 1, found.join('\n'));
    assert.match(found[0]!, /1440px wide but shown at 400px \(1x screen\), and in 2 more places; serve a smaller size/);
  });
});
