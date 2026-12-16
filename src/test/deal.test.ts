import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { expandNo, deal, loadLibrary, dataDir, readHistory, classify, addBuild, emptyHistory, main, printDeal, kindsFor, heroClass, sectionClass, globalHistoryFile, localDate, GROUNDS, SHAPES, KINDS, SERIF_CLASSES, HISTORY_KINDS, loudPairing, motionFor, temperFor, conceptFitsHero, conceptOnWholePicture, pricesLead, needsArtwork, conceptNeedsArtwork, MOTION_KINDS, type Deal, type DealOptions } from '../scripts/deal';

// The cross-project history is off unless enabled: make sure nothing in the environment enables it.
delete process.env.ARGUS_GLOBAL_HISTORY;

const DATA = dataDir();
const lib = loadLibrary(DATA);
const opts = (o: Partial<DealOptions> = {}): DealOptions => ({ n: 3, tone: 'lively', taste: 'any', picture: null, trade: [], kinds: null, needs: null, no: [], seed: '1', ...o });
const faceById = new Map(lib.faces.map((f) => [f.id, f]));
const seeds = (n: number, prefix = 's'): string[] => Array.from({ length: n }, (_, i) => prefix + i);

/** Run the command line, capturing what it prints. */
function cli(args: string[], now?: Date): { code: number; out: string } {
  const log = console.log;
  let out = '';
  console.log = (...a: unknown[]) => { out += a.join(' ') + '\n'; };
  try {
    return { code: main(args, now), out };
  } finally {
    console.log = log;
  }
}
function cliDeal(...args: string[]): Deal {
  const r = cli(['directions', '--json', '--seed', '2', ...args]);
  assert.equal(r.code, 0, args.join(' '));
  return JSON.parse(r.out) as Deal;
}
const tmp = (): string => fs.mkdtempSync(path.join(os.tmpdir(), 'argus-deal-'));

// ---- the data files ------------------------------------------------------------

test('the three data files are valid JSON with the expected counts, and no effects files remain', () => {
  assert.ok(lib.faces.length >= 60, 'faces');
  assert.ok(lib.pairings.length >= 30, 'pairings');
  assert.ok(lib.heroes.length >= 30, 'heroes');
  assert.ok(lib.sections.length >= 30, 'sections');
  assert.ok(!fs.existsSync(path.join(DATA, 'effects.pointer.json')));
  assert.ok(!fs.existsSync(path.join(DATA, 'effects.scroll.json')));
});

test('every id is unique within its file and across the libraries', () => {
  const all = [...lib.faces, ...lib.pairings, ...lib.heroes, ...lib.sections, ...lib.nav, ...lib.footers, ...GROUNDS, ...SHAPES].map((x) => x.id);
  const dup = all.filter((id, i) => all.indexOf(id) !== i);
  // A face and its one-family pairing may not share an id; nothing else repeats either.
  assert.deepEqual(dup, []);
});

test('every pairing references existing faces and never joins two faces of one classification', () => {
  for (const p of lib.pairings) {
    const d = faceById.get(p.display);
    const t = faceById.get(p.text);
    assert.ok(d && t, p.id);
    if (p.display !== p.text) assert.notEqual(d.classification, t.classification, p.id);
  }
});

test('faces carry a load route and a licence; faces that may not be redistributed are marked selfHostOnly with an official URL', () => {
  for (const f of lib.faces) {
    assert.ok(f.load.css || f.load.files, f.id);
    assert.ok(f.licence, f.id);
    if (/no redistribution/i.test(f.licence)) {
      assert.equal(f.selfHostOnly, true, f.id);
      assert.match(f.load.css ?? '', /^https:\/\/api\.fontshare\.com\//, f.id);
    } else assert.ok(!f.selfHostOnly, f.id);
  }
  assert.ok(lib.faces.filter((f) => f.selfHostOnly).length >= 10);
});

test('pairing blurbs describe the type only, never a trade', () => {
  const trades = /\b(patient|menu|menus|bakery|bakeries|cafe|diner|job names|bill|racing|firm|food-truck|arcade|council|order tickets|shopfront)\b/i;
  for (const p of lib.pairings) assert.doesNotMatch(p.why, trades, p.id);
});

test('heroes and sections carry the fields the dealer reads; avoid and loud are well formed', () => {
  for (const h of lib.heroes) {
    assert.ok(h.kinds?.length && h.needs.length && h.layout && h.fails, h.id);
    assert.ok(heroClass(h), h.id);
    if (h.avoid) assert.ok(Array.isArray(h.avoid), h.id);
  }
  for (const s of lib.sections) {
    assert.ok(s.fits.length && sectionClass(s), s.id);
    if (s.avoid) assert.ok(s.avoid.length, s.id);
  }
  assert.ok(lib.heroes.some((h) => h.loud) && lib.sections.some((s) => s.loud));
});

test('old concept and shape ids still work in saved record lines, exclusions and lookups', () => {
  for (const [old, current] of [['italic-over-capitals', 'title-at-dusk'], ['square-pill', 'square-soft']]) {
    assert.deepEqual(classify([old], lib), classify([current], lib));
    assert.equal(cli(['show', old]).out, cli(['show', current]).out);
    assert.ok(expandNo([old]).includes(current));
  }
});

test('templates do not prescribe decorative type changes, pills, arrows or dots', () => {
  const prompts = [
    ...SHAPES.map((x) => `${x.name} ${x.does}`),
    ...lib.concepts!.map((x) => `${x.name} ${x.idea} ${x.signature}`),
    ...lib.heroes.map((x) => `${x.layout} ${x.build}`),
    ...lib.sections.map((x) => `${x.layout} ${x.designed} ${x.phone}`),
    ...lib.nav.map((x) => x.layout),
  ];
  for (const text of prompts) assert.doesNotMatch(text, /\b(?:italics?|pills?|fully round|999px|arrows?(?! keys)|dots?)\b|[→↗•]/i);
});

// ---- dealing -------------------------------------------------------------------

test('the same seed deals the same directions; another seed deals others', () => {
  const a = deal(lib, opts({ seed: 'x' }));
  const b = deal(lib, opts({ seed: 'x' }));
  assert.deepEqual(a.directions.map((d) => d.record), b.directions.map((d) => d.record));
  const others = seeds(10).map((s) => deal(lib, opts({ seed: s })).directions.map((d) => d.record.join(' ')).join('|'));
  assert.ok(new Set(others).size > 5);
});

test('three directions: one of each kind, never sharing a hero, a structure class, a face or a shape', () => {
  for (const seed of seeds(60)) {
    const d = deal(lib, opts({ seed }));
    assert.deepEqual(d.directions.map((x) => x.kind), [...KINDS]);
    const heroes = d.directions.map((x) => x.hero.id);
    const classes = d.directions.map((x) => heroClass(x.hero));
    assert.equal(new Set(heroes).size, 3, seed);
    assert.equal(new Set(classes).size, 3, `${seed}: ${classes.join(',')}`);
    const faces = d.directions.flatMap((x) => [...new Set([x.faces.display.id, x.faces.text.id, x.faces.accent?.id].filter(Boolean))]);
    assert.equal(new Set(faces).size, faces.length, seed);
    assert.equal(new Set(d.directions.map((x) => x.shape.id)).size, 3, seed);
  }
});

test('ground families differ across three directions, and at most one pairs a light ground with a serif display', () => {
  for (const tone of ['calm', 'lively', 'bold'] as const) {
    for (const seed of seeds(80, tone)) {
      const d = deal(lib, opts({ seed, tone }));
      const families = d.directions.map((x) => x.ground.family);
      assert.ok(new Set(families).size >= 2, `${tone} ${seed}: ${families.join(',')}`);
      const lightSerif = d.directions.filter((x) => x.ground.family === 'light' && SERIF_CLASSES.includes(x.faces.display.classification));
      assert.ok(lightSerif.length <= 1, `${tone} ${seed}: ${lightSerif.map((x) => x.pairing.id).join(',')}`);
    }
  }
  // An owner whose taste is light still gets only one light ground with a serif display.
  for (const seed of seeds(40, 'light')) {
    const d = deal(lib, opts({ seed, taste: 'light' }));
    assert.ok(d.directions.every((x) => x.ground.family === 'light'));
    assert.ok(d.directions.filter((x) => SERIF_CLASSES.includes(x.faces.display.classification)).length <= 1, seed);
  }
});

test('overused faces, faces with no stylesheet and selfHostOnly faces are never dealt by default; --self-host allows the last two', () => {
  const blocked = new Set(lib.faces.filter((f) => f.overused || !f.load.css || f.selfHostOnly).map((f) => f.id));
  let selfHostSeen = false;
  for (const seed of seeds(80)) {
    for (const x of deal(lib, opts({ seed })).directions) for (const f of [x.faces.display, x.faces.text, x.faces.accent]) if (f) assert.ok(!blocked.has(f.id), f.id);
    for (const x of deal(lib, opts({ seed, selfHost: true })).directions) {
      for (const f of [x.faces.display, x.faces.text, x.faces.accent]) {
        if (f) assert.ok(!f.overused, f.id);
        if (f?.selfHostOnly) selfHostSeen = true;
      }
    }
  }
  assert.ok(selfHostSeen, 'with --self-host a selfHostOnly face can be dealt');
});

test('a calm tone never deals a loud hero, pairing, ground or section', () => {
  for (const seed of seeds(80)) {
    for (const x of deal(lib, opts({ seed, tone: 'calm' })).directions) {
      assert.ok(!x.hero.loud, x.hero.id);
      assert.ok(!loudPairing(x.pairing, x.faces.display), x.pairing.id);
      assert.ok(!x.ground.loud, x.ground.id);
      for (const s of x.sections) assert.ok(!s.loud, s.id);
    }
  }
});

test('trade fit is a hard filter: a bakery never gets a comparison table, a spec sheet or the editorial cover; a clinic never a configurator', () => {
  for (const seed of seeds(80)) {
    for (const x of deal(lib, opts({ seed, trade: ['bakery'] })).directions) {
      const ids = x.sections.map((s) => s.id);
      assert.ok(!ids.includes('comparison-table') && !ids.includes('spec-sheet') && !ids.includes('calculator'), ids.join(','));
      assert.notEqual(x.hero.id, 'editorial-cover');
      for (const s of x.sections) assert.ok(!(s.avoid ?? []).includes('bakery'), s.id);
    }
    for (const x of deal(lib, opts({ seed, trade: ['clinic'] })).directions) {
      assert.ok(!x.sections.some((s) => s.id === 'configurator' || s.id === 'marquee'));
      assert.ok(!(x.hero.avoid ?? []).includes('clinic'), x.hero.id);
    }
  }
});

test('--no filters heroes, sections, pairings, grounds and shapes by id, word, class or family', () => {
  for (const seed of seeds(40)) {
    const d = deal(lib, opts({ seed, no: ['dark', 'serif', 'sticky-steps', 'cut-out', 'square', 'marquee'] }));
    for (const x of d.directions) {
      assert.notEqual(x.ground.family, 'dark');
      assert.ok(!SERIF_CLASSES.includes(x.faces.display.classification) && !SERIF_CLASSES.includes(x.faces.text.classification), x.pairing.id);
      assert.ok(!x.hero.needs.includes('cut-out'), x.hero.id);
      assert.notEqual(x.shape.id, 'square');
      for (const s of x.sections) assert.ok(sectionClass(s) !== 'sticky-steps' && s.id !== 'marquee', s.id);
    }
  }
});

test('--no matches common spellings: stacking-cards, sticky, split', () => {
  assert.ok(expandNo(['Stacking cards']).includes('stacked-cards'));
  assert.ok(expandNo(['sticky']).includes('sticky-steps'));
  assert.ok(expandNo(['split']).includes('side-by-side'));
  for (const seed of seeds(40)) {
    for (const x of deal(lib, opts({ seed, tone: 'bold', no: ['stacking-cards', 'sticky', 'split'] })).directions) {
      assert.notEqual(x.hero.id, 'stacked-cards');
      assert.notEqual(heroClass(x.hero), 'side-by-side', x.hero.id);
      for (const s of x.sections) assert.ok(sectionClass(s) !== 'sticky-steps' && s.family !== 'split', s.id);
    }
  }
});

test('constraints: --picture product deals no photo hero, --taste light deals only light grounds, --taste dark none', () => {
  for (const seed of seeds(30)) {
    for (const x of deal(lib, opts({ seed, picture: 'product' })).directions) assert.ok(x.hero.modes.includes('product'), x.hero.id);
    for (const x of deal(lib, opts({ seed, taste: 'light' })).directions) assert.equal(x.ground.family, 'light');
    for (const x of deal(lib, opts({ seed, taste: 'dark' })).directions) assert.notEqual(x.ground.family, 'light');
  }
});

test('three directions are minimal, picture-led and expressive in order; --kinds and the tone choose otherwise', () => {
  assert.deepEqual(kindsFor({ n: 3, tone: 'lively', kinds: null }, 3), ['minimal', 'picture-led', 'expressive']);
  assert.deepEqual(kindsFor({ n: 1, tone: 'calm', kinds: null }, 1), ['minimal']);
  assert.deepEqual(kindsFor({ n: 1, tone: 'bold', kinds: null }, 1), ['expressive']);
  assert.deepEqual(kindsFor({ n: 2, tone: 'lively', kinds: ['expressive'] }, 2), ['expressive', 'expressive']);
  assert.deepEqual(deal(lib, opts({ picture: 'type' })).directions.map((x) => x.kind), ['minimal', 'expressive', 'expressive']);
});

test('a hotel can feature one strong photograph or another composition; no automatic loop or fixed crop', () => {
  const structures = new Set<string>();
  for (const seed of seeds(40)) {
    const d = deal(lib, opts({ seed, trade: ['hotel'], n: 1 }));
    const { hero } = d.directions[0]!;
    assert.ok(!hero.pictureFree && !hero.needs.includes('video'), hero.id);
    structures.add(heroClass(hero));
    assert.doesNotMatch(printDeal(d), /muted loop|Built as dealt|whatever the concept asks|grade --look dusk/);
    for (const x of deal(lib, opts({ seed, trade: ['saas'], motion: 'moment' })).directions) assert.ok(!x.hero.needs.includes('video'), x.hero.id);
  }
  assert.ok(structures.has('full-bleed') && structures.size > 1, [...structures].join(', '));
});

test('--keep deals the others away from a kept direction: never its hero, structure class, faces or ground family', () => {
  for (const seed of seeds(40)) {
    const first = deal(lib, opts({ seed })).directions[0]!;
    const again = deal(lib, opts({ seed: seed + 'r', n: 2, kinds: ['picture-led', 'expressive'], keep: first.record }));
    for (const x of again.directions) {
      assert.notEqual(x.hero.id, first.hero.id);
      assert.notEqual(heroClass(x.hero), heroClass(first.hero));
      for (const f of [x.faces.display, x.faces.text]) assert.ok(![first.faces.display.id, first.faces.text.id].includes(f.id));
    }
    assert.match(again.notes.join(' '), /Kept:/);
  }
});

test('the printed first-screen rules agree with first-screen.md: about five groups, the checker prompts above seven, proof only when given', () => {
  const rules = deal(lib, opts()).rules.join(' ');
  assert.match(rules, /About five groups/);
  assert.match(rules, /hero-crowded prompts above seven/);
  assert.match(rules, /when the owner gave proof/);
  const card = fs.readFileSync(path.join(DATA, '..', '..', 'references', 'first-screen.md'), 'utf8');
  assert.match(card, /About five groups/);
  assert.match(card, /prompts above seven/);
  // No printed rule forces a size, a crop or an overlap.
  assert.doesNotMatch(rules, /must overlap|crop to|at \d+px tall/i);
});

test('the deal prints no effects, no absolute install path, and a record line that record accepts as printed', () => {
  const d = deal(lib, opts({ seed: '7' }));
  const text = printDeal(d, '.argus/history.json');
  assert.doesNotMatch(text, /signature|hover on|reveals|centrepiece|effects\.pointer/i);
  assert.doesNotMatch(text, new RegExp(__dirname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const line = /Record +deal\.js record --history \S+ (.+)/.exec(text)?.[1] ?? '';
  const { add, unknown } = classify(line.split(' '), lib);
  assert.deepEqual(unknown, []);
  assert.ok(add.pairings?.length && add.heroes?.length && add.grounds?.length && add.shapes?.length && add.sections?.length);
});

// ---- history -------------------------------------------------------------------

test('the history is a soft preference: recent items are dealt less often, never ruled out', () => {
  let h = emptyHistory();
  const used = deal(lib, opts({ seed: 'h' })).directions[0]!;
  h = addBuild(h, classify(used.record, lib).add, '2026-11-01');
  let same = 0;
  let sameWithout = 0;
  for (const seed of seeds(120, 'h')) {
    if (deal(lib, opts({ seed }), h).directions[0]!.hero.id === used.hero.id) same++;
    if (deal(lib, opts({ seed })).directions[0]!.hero.id === used.hero.id) sameWithout++;
  }
  assert.ok(same < sameWithout, `${same} vs ${sameWithout}`);
});

test('record and directions --history round-trip through a file; the date is the local date', () => {
  const dir = tmp();
  try {
    const file = path.join(dir, 'history.json');
    const now = new Date(2026, 10, 26, 0, 30);
    const r = cli(['record', '--history', file, 'quiet-statement', 'plain-white', 'softened', 'index-strip'], now);
    assert.equal(r.code, 0, r.out);
    const h = readHistory(file);
    assert.equal(h.heroes[0]?.id, 'quiet-statement');
    assert.equal(h.heroes[0]?.date, '2026-11-26');
    assert.equal(localDate(now), '2026-11-26');
    assert.ok(h.structures.some((e) => e.id.startsWith('hero/')));
    assert.equal(cli(['directions', '--history', file, '--seed', '1']).code, 0);
    for (const k of HISTORY_KINDS) assert.ok(Array.isArray(h[k]));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('record rejects ids that are not in the library and writes nothing for them; a prefixed section made for the page goes to the project only', () => {
  const dir = tmp();
  const globalFile = path.join(dir, 'global.json');
  try {
    const file = path.join(dir, 'history.json');
    const bad = cli(['record', '--history', file, 'quiet-statment', 'plain-wite']);
    assert.equal(bad.code, 1);
    assert.match(bad.out, /Not in the library, not recorded: quiet-statment plain-wite/);
    assert.ok(!fs.existsSync(file));
    const mixed = cli(['record', '--history', file, `--global-history=${globalFile}`, 'quiet-statement', 'typo-here', 'section:my-own-panel']);
    assert.equal(mixed.code, 0, mixed.out);
    const h = readHistory(file);
    assert.deepEqual(h.sections.map((e) => e.id), ['my-own-panel']);
    assert.ok(!JSON.stringify(h).includes('typo-here'));
    const g = readHistory(globalFile);
    assert.deepEqual(g.heroes.map((e) => e.id), ['quiet-statement']);
    assert.ok(!JSON.stringify(g).includes('my-own-panel') && !JSON.stringify(g).includes('typo-here'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('the cross-project history is opt-in: nothing is read or written outside the project unless enabled', () => {
  const home = tmp();
  const dir = tmp();
  const oldHome = process.env.HOME;
  const oldProfile = process.env.USERPROFILE;
  process.env.HOME = home;
  process.env.USERPROFILE = home;
  try {
    assert.equal(globalHistoryFile(undefined, undefined), null);
    assert.equal(globalHistoryFile(undefined, ''), null);
    assert.equal(globalHistoryFile(undefined, '0'), null);
    assert.equal(globalHistoryFile('/x/h.json', undefined), '/x/h.json');
    assert.equal(globalHistoryFile(true, undefined), path.join(os.homedir(), '.argus', 'history.json'));
    assert.equal(globalHistoryFile(undefined, '/y/h.json'), '/y/h.json');
    assert.equal(globalHistoryFile(undefined, '1'), path.join(os.homedir(), '.argus', 'history.json'));
    const file = path.join(dir, 'history.json');
    assert.equal(cli(['record', '--history', file, 'quiet-statement']).code, 0);
    assert.ok(!fs.existsSync(path.join(home, '.argus')), 'nothing written to the home folder');
    assert.equal(cli(['record', '--history', file, '--global-history', 'letter']).code, 0);
    assert.equal(os.homedir(), home);
    assert.ok(fs.existsSync(path.join(home, '.argus', 'history.json')), 'written when enabled');
  } finally {
    if (oldHome === undefined) delete process.env.HOME;
    else process.env.HOME = oldHome;
    if (oldProfile === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = oldProfile;
    fs.rmSync(home, { recursive: true, force: true });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('an old history with effects entries still reads; the effects are ignored', () => {
  const dir = tmp();
  try {
    const file = path.join(dir, 'h.json');
    fs.writeFileSync(file, JSON.stringify({ heroes: [{ id: 'letter', date: '2026-11-01', build: 1 }], effects: [{ id: 'cursor-torch', date: '2026-11-01', build: 1 }] }));
    const h = readHistory(file);
    assert.equal(h.heroes.length, 1);
    assert.ok(!('effects' in h));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// ---- the command line ----------------------------------------------------------

test('directions recommends one by default; Studio offers three; --n overrides either without changing motion', () => {
  for (const [args, count] of [
    [[], 1], [['--effort', 'standard'], 1], [['--effort=studio'], 3],
    [['--n', '5'], 5], [['--effort', 'standard', '--n', '2'], 2], [['--n', '6', '--effort', 'studio'], 6],
  ] as const) {
    const d = cliDeal(...args);
    assert.equal(d.directions.length, count, args.join(' '));
    assert.equal(d.options.n, count);
    assert.equal(d.motion, 'still');
  }
  assert.deepEqual(cliDeal('--effort', 'studio').directions.map((x) => x.kind), [...KINDS]);
  assert.deepEqual(cliDeal('--effort', 'standard', '--motion', 'showpiece', '--tone', 'calm').directions.map((x) => x.kind), ['minimal']);
  assert.match(cli(['directions', '--seed', '2']).out, /recommend/i);
});

test('Quick skips dealing; an invalid effort is an error even with a count', () => {
  const quick = cli(['directions', '--effort', 'quick']);
  assert.equal(quick.code, 1);
  assert.match(quick.out, /quick.*(?:skip|no |does not need).*deal/i);
  for (const effort of ['showpiece', 'big', '']) {
    const r = cli(['directions', '--n', '2', '--effort', effort]);
    assert.equal(r.code, 1);
    assert.match(r.out, /--effort.*standard.*studio/i);
  }
});

test('the command line: --help, list, show and --n outside 1-6 is an error', () => {
  assert.match(cli(['--help']).out, /Usage: node deal\.js/);
  assert.match(cli(['list', 'heroes', '--tag', 'minimal']).out, /quiet-statement/);
  assert.match(cli(['list', 'fonts', '--tag', 'self-host-only']).out, /no redistribution/);
  const effects = cli(['list', 'effects']);
  assert.equal(effects.code, 1);
  assert.match(effects.out, /no longer dealt/);
  assert.match(cli(['show', 'switzer']).out, /selfHostOnly/);
  for (const n of ['9', '0', '2.5', 'x', '']) {
    const r = cli(['directions', '--n', n]);
    assert.equal(r.code, 1, n);
    assert.match(r.out, /--n is a whole number from 1 to 6/);
  }
  assert.equal(cli(['directions', '--trad', 'x']).code, 1);
  // Older run files may still pass --verbs; it is accepted and ignored.
  assert.equal(cli(['directions', '--verbs', 'pour', '--seed', '1']).code, 0);
});

// ---- the motion level ------------------------------------------------------------

test('trade and temperament never opt into motion; explicit motion gets trade guidance, not a page of compulsory effects', () => {
  for (const trade of [[], ['studio'], ['fashion', 'retail'], ['portfolios'], ['clinic']]) assert.equal(motionFor(trade), 'still');
  assert.equal(motionFor(['clinic'], 'showpiece'), 'showpiece');
  assert.equal(motionFor(['studio'], 'moment'), 'moment');
  const still = cli(['directions', '--trade', 'studio', '--temper', 'lively', '--seed', '1']).out;
  assert.match(still, /Motion level: still.*hover.*focus.*press/i);
  assert.doesNotMatch(still, /Motion: |Temperament |the owner's choice/);
  const moving = (...args: string[]): string => cli(['directions', '--seed', '1', ...args]).out;
  const show = moving('--motion', 'showpiece', '--trade', 'studio');
  assert.match(show, /Motion level: showpiece/);
  assert.match(show, /Temperament lively/);
  const moment = moving('--motion', 'moment', '--trade', 'cancer clinic');
  assert.match(moment, /Motion level: moment/);
  assert.match(moment, /Temperament gentle/);
  for (const text of [show, moment]) {
    assert.match(text, /optional/i);
    assert.doesNotMatch(text, /moves all the way down|smooth scroll|reveal in every section|preloader|WebGL layer/);
  }
  assert.match(moving('--motion', 'moment', '--trade', 'hotel'), /Temperament composed/);
  assert.match(moving('--motion', 'moment', '--trade', 'hotel', '--temper', 'gentle'), /Temperament gentle/);
  assert.equal(cli(['directions', '--temper', 'wild']).code, 1);
  for (const level of ['studio', 'loud', '']) {
    const bad = cli(['directions', '--motion', level]);
    assert.equal(bad.code, 1);
    assert.match(bad.out, /--motion is still, moment or showpiece/);
  }
});

test('a requested video can open the page without adding unrelated animation; explicit still or --no video wins', () => {
  for (const args of [['--video'], ['--picture', 'video'], ['--needs', 'video']]) {
    const d = cliDeal('--trade', 'saas', ...args);
    const x = d.directions[0]!;
    assert.ok(x.hero.needs.includes('video'), x.hero.id);
    assert.ok(!x.motionSet);
    assert.match(printDeal(d), /muted loop.*pause.*poster.*reduced motion/);
    for (const exclusion of [['--motion', 'still'], ['--no', 'video']]) {
      const filtered = cliDeal('--trade', 'hotel', ...args, ...exclusion);
      assert.ok(filtered.directions.every((y) => !y.hero.needs.includes('video') && !y.motionSet));
    }
  }
});

test('--motion showpiece leans picture-led and expressive directions to louder heroes; minimal and calm are untouched', () => {
  const loudHeroes = (motion: 'moment' | 'showpiece', tone: DealOptions['tone'] = 'lively'): { other: number; minimal: number } => {
    let other = 0;
    let minimal = 0;
    for (const seed of seeds(60, 'm')) {
      for (const x of deal(lib, opts({ seed, motion, tone, trade: ['studio'] })).directions) {
        if (!x.hero.loud) continue;
        if (x.kind === 'minimal') minimal++;
        else other++;
      }
    }
    return { other, minimal };
  };
  const moment = loudHeroes('moment');
  const show = loudHeroes('showpiece');
  assert.ok(show.other > moment.other, `${show.other} loud heroes under showpiece, ${moment.other} under moment`);
  assert.equal(show.minimal, moment.minimal);
  assert.deepEqual(loudHeroes('showpiece', 'calm'), { other: 0, minimal: 0 });
});

test('a set never deals the side-by-side hero or sticky-step sections to more than one direction', () => {
  for (const trade of [[], ['bakery'], ['clinic', 'dentist'], ['studio'], ['saas'], ['hotel']]) {
    for (const tone of ['calm', 'lively', 'bold'] as const) {
      for (const seed of seeds(25, trade.join('-') + tone)) {
        const d = deal(lib, opts({ seed, tone, trade }));
        const splits = d.directions.filter((x) => heroClass(x.hero) === 'side-by-side').length;
        const sticky = d.directions.filter((x) => x.sections.some((s) => sectionClass(s) === 'sticky-steps')).length;
        assert.ok(splits <= 1, `${seed}: ${splits} side-by-side heroes`);
        assert.ok(sticky <= 1, `${seed}: ${sticky} directions with sticky steps`);
      }
    }
  }
  // --keep with a sticky-step section: the re-dealt others get none.
  const sticky = lib.sections.find((s) => sectionClass(s) === 'sticky-steps')!;
  for (const seed of seeds(15, 'keep')) {
    const d = deal(lib, opts({ seed, n: 2, keep: ['calm-split', sticky.id] }));
    for (const x of d.directions) {
      assert.notEqual(heroClass(x.hero), 'side-by-side', seed);
      assert.ok(!x.sections.some((s) => sectionClass(s) === 'sticky-steps'), seed);
    }
  }
});

test('every hero the dealer can deal has build guidance: deal.js show <id> gives its layout, build and failure, and first-screen.md says where to look', () => {
  for (const h of lib.heroes) {
    const r = cli(['show', h.id]);
    assert.equal(r.code, 0, h.id);
    for (const field of ['layout:', 'build:', 'fails:']) assert.match(r.out, new RegExp('^' + field, 'm'), `${h.id} has no ${field}`);
  }
  const card = fs.readFileSync(path.join(__dirname, '..', '..', 'skills', 'argus', 'references', 'first-screen.md'), 'utf8');
  assert.match(card, /deal\.js show <hero id>/);
  const heroesMd = fs.readFileSync(path.join(__dirname, '..', '..', 'skills', 'argus', 'references', 'heroes.md'), 'utf8');
  for (const section of ['Picture and type', 'Full-bleed openings', 'Cut-outs', 'Type-led heroes']) {
    assert.ok(card.includes(section), `first-screen.md names heroes.md "${section}"`);
    assert.ok(heroesMd.includes('## ' + section), section);
  }
});

// ---- contextual splits and opt-in patterns ---------------------------------------

const TRADES = [[], ['bakery'], ['clinic', 'dentist'], ['studio'], ['saas'], ['hotel'], ['defence', 'technology', 'engineering'], ['legal'], ['plumber'], ['restaurant'], ['menus']];
const PICTURES = [null, 'photographs', 'product', 'type', 'video'] as const;

test('a split can fit a clinic without opt-in; a form favours it, but --no split or missing assets still rule it out', () => {
  const count = (options: Partial<DealOptions>): number => seeds(40, 'split').filter((seed) => {
    const d = deal(lib, opts({ seed, n: 1, tone: 'calm', needs: ['full-bleed-photo'], ...options }));
    return heroClass(d.directions[0]!.hero) === 'side-by-side';
  }).length;
  const clinic = count({ trade: ['clinic'] });
  assert.ok(clinic > 0 && clinic < 40, `clinic: ${clinic}`);
  const form = { needs: ['form-in-hero', 'full-bleed-photo'] };
  assert.ok(count(form) > count({}));
  assert.equal(count({ ...form, allow: ['side-by-side'], no: ['split'] }), 0);
  assert.equal(count({ needs: ['form-in-hero'], allow: ['split'] }), 0);
  assert.doesNotMatch(cli(['directions', '--seed', '3']).out, /No side-by-side first screen was dealt/);
});

test('--allow side-by-side or --needs form-in-hero deals a side-by-side first screen to one direction at most, and sometimes to one', () => {
  let dealt = 0;
  for (const trade of TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) {
    for (const seed of seeds(10, 'allow' + trade.join('-') + tone)) {
      for (const o of [{ allow: ['side-by-side'] }, { allow: ['split'] }, { needs: ['form-in-hero', 'full-bleed-photo'] }]) {
        const d = deal(lib, opts({ seed, tone, trade, n: 5, ...o }));
        const n = d.directions.filter((x) => heroClass(x.hero) === 'side-by-side').length;
        assert.ok(n <= 1, `${seed}: ${n}`);
        dealt += n;
      }
    }
  }
  assert.ok(dealt > 50, `side-by-side dealt ${dealt} times when asked`);
  const r = cli(['directions', '--allow', 'side-by-side', '--seed', '3']);
  assert.equal(r.code, 0);
  assert.doesNotMatch(r.out, /No side-by-side first screen was dealt/);
});

test('the minimal kind never runs dry of heroes without the split, for every common trade and picture mode', () => {
  for (const trade of TRADES) for (const picture of PICTURES) for (const tone of ['calm', 'lively', 'bold'] as const) {
    for (const seed of seeds(6, 'dry' + trade.join('-') + picture + tone)) {
      const d = deal(lib, opts({ seed, tone, trade, picture, kinds: ['minimal'], n: 1, no: ['split'] }));
      const x = d.directions[0]!;
      assert.ok((x.hero.kinds ?? []).includes('minimal'), `${trade} ${picture} ${tone}: ${x.hero.id}`);
      assert.ok(!d.notes.some((nt) => /No hero (of kind|fits)/.test(nt)), d.notes.join(' | '));
    }
  }
  for (const id of ['quiet-field', 'centred-frame']) assert.ok(lib.heroes.find((h) => h.id === id)?.kinds?.includes('minimal'), id);
});

test('a monospace face is never dealt by default: no mono text face, and a pairing\'s mono third face is left out unless asked', () => {
  const mono = (id?: string): boolean => !!id && faceById.get(id)?.classification === 'mono';
  let leftOut = 0;
  for (const trade of TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) {
    for (const seed of seeds(10, 'mono' + trade.join('-') + tone)) {
      const d = deal(lib, opts({ seed, tone, trade, n: 5 }));
      for (const x of d.directions) {
        assert.ok(![x.faces.display.id, x.faces.text.id, x.faces.accent?.id].some(mono), `${seed}: ${x.pairing.id}`);
        if (x.pairing.accent && mono(x.pairing.accent)) leftOut++;
      }
    }
  }
  assert.ok(leftOut > 0, 'pairings with a mono third face are still dealt, without it');
  let kept = 0;
  for (const seed of seeds(40, 'code')) for (const x of deal(lib, opts({ seed, n: 5, needs: ['code', 'full-bleed-photo'] })).directions) if (mono(x.faces.accent?.id)) kept++;
  assert.ok(kept > 0, '--needs code keeps the mono third face');
});

test('the minimal direction\'s ground varies across light, mid, dark and colour families unless --taste says otherwise', () => {
  const families = new Map<string, number>();
  for (const seed of seeds(200, 'ground')) {
    const x = deal(lib, opts({ seed, tone: 'calm' })).directions.find((dir) => dir.kind === 'minimal')!;
    families.set(x.ground.family ?? '', (families.get(x.ground.family ?? '') ?? 0) + 1);
  }
  for (const f of ['light', 'mid', 'dark', 'colour']) assert.ok((families.get(f) ?? 0) >= 20, `${f}: ${families.get(f) ?? 0} of 200`);
  for (const seed of seeds(30, 'light')) {
    const x = deal(lib, opts({ seed, taste: 'light' })).directions.find((dir) => dir.kind === 'minimal')!;
    assert.equal(x.ground.family, 'light', seed);
  }
});

test('pinned step sequences and timelines are dealt only when asked (--allow sticky-steps, --allow timeline)', () => {
  const habit = (x: { sections: { id: string }[] }, cls: string): boolean => x.sections.some((s) => sectionClass(lib.sections.find((y) => y.id === s.id)!) === cls);
  let withSticky = 0, withTimeline = 0;
  for (const trade of [[], ['clinic'], ['hotel'], ['saas'], ['heritage', 'process']]) {
    for (const seed of seeds(20, 'habit' + trade.join('-'))) {
      for (const x of deal(lib, opts({ seed, trade })).directions) {
        assert.ok(!habit(x, 'sticky-steps') && !habit(x, 'timeline'), `${seed}: ${x.sections.map((s) => s.id).join(',')}`);
      }
      if (deal(lib, opts({ seed, trade, allow: ['sticky'] })).directions.some((x) => habit(x, 'sticky-steps'))) withSticky++;
      const t = deal(lib, opts({ seed, trade, allow: ['timeline'] })).directions;
      assert.ok(!t.some((x) => habit(x, 'sticky-steps')), seed);
      if (t.some((x) => habit(x, 'timeline'))) withTimeline++;
    }
  }
  assert.ok(withSticky > 0 && withTimeline > 0, `${withSticky} ${withTimeline}`);
  assert.match(deal(lib, opts({ seed: 'n' })).notes.join('\n'), /No pinned step sequence or timeline/);
});

// ---- concepts ------------------------------------------------------------------

test('concepts carry the fields the dealer reads, and no id clashes with another library', () => {
  const concepts = lib.concepts ?? [];
  assert.ok(concepts.length >= 35);
  const others = new Set([...lib.heroes, ...lib.sections, ...lib.pairings, ...lib.faces, ...lib.nav, ...lib.footers].map((x) => x.id));
  const seen = new Set<string>();
  for (const c of concepts) {
    assert.ok(c.name && c.family && c.idea && c.signature && c.suits.length && c.kinds.length, c.id);
    assert.ok(['words', 'picture', 'object'].includes(c.leads), c.id);
    // Every look has a real precedent, or an owner picked it.
    assert.ok((c.seen?.length ?? 0) > 0 || c.picked, c.id);
    assert.ok(c.kinds.every((k) => (KINDS as readonly string[]).includes(k)), c.id);
    assert.ok(!seen.has(c.id) && !others.has(c.id), c.id);
    seen.add(c.id);
  }
});

test('every direction is dealt a concept: different families in a set, fit for the trade, tone and level', () => {
  for (const s of seeds(12)) {
    const d = deal(lib, opts({ seed: s, n: 5, trade: ['hospital'], tone: 'calm' }));
    const cs = d.directions.map((x) => x.concept!);
    assert.equal(new Set(cs.map((c) => c.id)).size, 5);
    assert.equal(new Set(cs.map((c) => c.family)).size, 5);
    for (const c of cs) {
      assert.ok(!c.loud && !c.showpiece && !c.only, c.id);
      assert.ok(!(c.avoid ?? []).includes('care'), c.id);
    }
    assert.equal(d.directions[0]!.record[0], cs[0]!.id);
  }
  const still = deal(lib, opts({ seed: 'st', n: 5, trade: ['bakery'], motion: 'still' }));
  assert.ok(still.directions.every((x) => !x.concept!.moves));
  const typeOnly = deal(lib, opts({ seed: 'ty', n: 5, trade: ['saas'], picture: 'type' }));
  assert.ok(typeOnly.directions.every((x) => !(x.concept!.needs ?? []).includes('photographs')));
});

test('a concept shown before is not dealt again while others are left, and runs differ', () => {
  let h = emptyHistory();
  const shown = new Set<string>();
  for (let i = 0; i < 5; i++) {
    const d = deal(lib, opts({ seed: 'run' + i, n: 3, trade: ['hotel'] }), h);
    for (const x of d.directions) {
      assert.ok(!shown.has(x.concept!.id), `${x.concept!.id} dealt twice`);
      shown.add(x.concept!.id);
    }
    h = addBuild(h, { concepts: d.directions.map((x) => x.concept!.id) }, '2026-11-27');
  }
  assert.equal(shown.size, 15);
  const fresh = seeds(10).map((s) => deal(lib, opts({ seed: s, n: 5, trade: ['hotel'] })).directions.map((x) => x.concept!.id));
  assert.ok(new Set(fresh.flat()).size >= 15);
});

// ---- faults from unattended builds -------------------------------------------------

const BUILD_TRADES = [[], ['bakery'], ['hospital'], ['hotel'], ['bike', 'repair'], ['law', 'firm'], ['freight', 'software'], ['motion', 'studio'], ['vineyard'], ['restaurant'], ['saas']];

test('default and explicit still exclude motion-dependent assets, even if the trade or supplied assets suit them', () => {
  const moving = ['marquee-title', 'pokeable-object', 'collage-regroup', 'tile-grid-opens', 'frame-to-bleed', 'loop-hero', 'object-3d', 'scroll-scrub'];
  const motionIds = new Set(lib.motion!.map((m) => m.id));
  for (const trade of [...BUILD_TRADES, ['events'], ['hardware']]) for (const seed of seeds(12, 'still')) {
    const needs = ['photo-set', 'full-bleed-photo', 'cut-out', '3d', 'footage-sequence', 'illustration'];
    for (const motion of [null, 'still'] as const) {
      const d = deal(lib, opts({ seed, motion, trade, n: 6, needs: seed.endsWith('1') ? needs : null }));
      assert.equal(d.motion, 'still');
      for (const x of d.directions) {
        assert.ok(!x.motionSet && !x.record.some((id) => motionIds.has(id)), seed);
        assert.ok(!x.hero.needs.includes('video') && !moving.includes(x.hero.id) && !x.hero.moves, x.hero.id);
        assert.ok(!x.concept?.moves && !x.concept?.showpiece && x.concept?.id !== 'working-diagram', x.concept?.id ?? seed);
        assert.ok(!x.sections.some((s) => s.id === 'marquee'), seed);
        assert.notEqual(x.nav.id, 'morph-on-scroll');
      }
    }
  }
  const explicit = seeds(15).flatMap((seed) => deal(lib, opts({ seed, n: 5, trade: ['events'], motion: 'showpiece' })).directions);
  assert.ok(explicit.some((x) => moving.includes(x.hero.id)), 'motion-led compositions remain available on request');
});

test('a concept and a hero that cannot be built together are never paired: no type poster on a picture, no picture look on type alone', () => {
  const poster = lib.concepts!.find((c) => c.id === 'type-poster')!;
  assert.equal(poster.firstScreen, 'type');
  const whole = lib.heroes.filter((h) => h.whole);
  assert.ok(whole.length && whole.every((h) => !conceptFitsHero(poster, h)), 'a whole-screen picture never carries a type poster');
  for (const trade of BUILD_TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) for (const picture of [null, 'photographs', 'type', 'product'] as const) {
    for (const seed of seeds(6, 'fit' + trade.join('-') + tone + picture)) {
      for (const n of [3, 5]) {
        for (const x of deal(lib, opts({ seed, tone, trade, picture, n, artwork: seed.endsWith('1') })).directions) {
          if (!x.concept) continue;
          assert.ok(conceptFitsHero(x.concept, x.hero), `${seed} ${x.kind}: ${x.concept.id} on ${x.hero.id}`);
          if (x.concept.firstScreen === 'type') assert.ok(x.hero.pictureFree && !x.hero.whole, x.hero.id);
          if (x.concept.leads === 'picture') assert.ok(!x.hero.pictureFree, `${x.concept.id} on ${x.hero.id}`);
        }
      }
    }
  }
});

test('a whole-screen picture is only paired with a concept that can open on one; never a look led by type, flat colour, a list or an object', () => {
  const byId = (id: string) => lib.concepts!.find((c) => c.id === id)!;
  const whole = lib.heroes.filter((h) => h.whole);
  for (const id of ['sections-of-flat-colour', 'type-poster', 'giant-cropped-type', 'names-as-a-list', 'one-object', 'headline-then-room']) {
    assert.ok(!conceptOnWholePicture(byId(id)) && whole.every((h) => !conceptFitsHero(byId(id), h)), id);
  }
  const split = lib.heroes.find((h) => h.id === 'calm-split')!;
  for (const id of ['place-full-bleed', 'one-picture-per-screen']) assert.ok(!conceptFitsHero(byId(id), split), id);
  for (const c of lib.concepts!) if (c.leads !== 'picture' && c.onPicture === undefined) assert.ok(whole.every((h) => !conceptFitsHero(c, h)), c.id);
  // A type-only or list-led first screen never carries a look that leads with a picture.
  for (const h of lib.heroes.filter((x) => x.pictureFree)) for (const c of lib.concepts!) if (c.leads === 'picture') assert.ok(!conceptFitsHero(c, h), `${c.id} on ${h.id}`);
  for (const trade of BUILD_TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) for (const picture of [null, 'photographs', 'video'] as const) {
    for (const seed of seeds(8, 'whole' + trade.join('-') + tone + picture)) {
      for (const x of deal(lib, opts({ seed, tone, trade, picture, n: seed.endsWith('1') ? 5 : 3, artwork: seed.endsWith('2') })).directions) {
        if (!x.hero.whole) continue;
        assert.ok(x.concept, `${seed} ${x.kind}: ${x.hero.id} has no concept`);
        assert.ok(conceptOnWholePicture(x.concept!), `${seed} ${x.kind}: ${x.concept!.id} on ${x.hero.id}`);
      }
    }
  }
});

test('photographs do not force picture-led or expressive directions into whole-screen openings', () => {
  for (const kind of ['picture-led', 'expressive'] as const) {
    const heroes = seeds(50, kind).map((seed) => deal(lib, opts({ seed, n: 1, kinds: [kind], picture: 'photographs' })).directions[0]!.hero);
    const alternatives = new Set(heroes.filter((h) => !h.whole).map(heroClass));
    assert.ok(alternatives.size >= 3, `${kind}: ${[...alternatives].join(', ')}`);
  }
});

test('artwork is dealt only when --picture says it can be made; absent, photographs only', () => {
  assert.ok(lib.heroes.find((h) => h.id === 'artwork-whole') && needsArtwork(lib.heroes.find((h) => h.id === 'artwork-whole')!));
  assert.ok(conceptNeedsArtwork(lib.concepts!.find((c) => c.id === 'figures-as-a-picture')!));
  let withArtwork = 0;
  for (const trade of BUILD_TRADES) for (const picture of [null, 'photographs', 'type', 'product'] as const) {
    for (const seed of seeds(10, 'art' + trade.join('-') + picture)) {
      for (const x of deal(lib, opts({ seed, trade, picture, n: 5 })).directions) {
        assert.ok(!needsArtwork(x.hero), `${seed}: ${x.hero.id}`);
        assert.ok(!x.concept || !conceptNeedsArtwork(x.concept), `${seed}: ${x.concept?.id}`);
      }
      for (const x of deal(lib, opts({ seed, trade, picture, n: 5, artwork: true })).directions) if (needsArtwork(x.hero) || (x.concept && conceptNeedsArtwork(x.concept))) withArtwork++;
    }
  }
  assert.ok(withArtwork > 0, 'with artwork available it can be dealt');
  // The command line: artwork goes alongside one picture mode; two modes, or an unknown word, is an error.
  const r = cli(['directions', '--picture', 'photographs,artwork', '--seed', '1', '--json']);
  assert.equal(r.code, 0, r.out);
  const o = (JSON.parse(r.out) as { options: DealOptions }).options;
  assert.equal(o.picture, 'photographs');
  assert.equal(o.artwork, true);
  assert.equal(cli(['directions', '--picture', 'artwork', '--seed', '1']).code, 0);
  assert.equal(cli(['directions', '--picture', 'photographs,type']).code, 1);
  assert.equal(cli(['directions', '--picture', 'drawings']).code, 1);
  assert.match(cli(['directions', '--seed', '1']).out, /No artwork was dealt/);
});

test('at most one direction leads with a price list, an offer table or a figure', () => {
  assert.ok(lib.heroes.filter((h) => h.prices).length >= 2 && lib.concepts!.filter((c) => c.prices).length >= 2);
  let led = 0;
  for (const trade of BUILD_TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) for (const picture of [null, 'type'] as const) {
    for (const seed of seeds(8, 'price' + trade.join('-') + tone + picture)) {
      for (const n of [3, 5, 6]) {
        const d = deal(lib, opts({ seed, tone, trade, picture, n }));
        const p = d.directions.filter(pricesLead);
        assert.ok(p.length <= 1, `${seed} n=${n}: ${p.map((x) => `${x.hero.id}/${x.concept?.id}`).join(', ')}`);
        led += p.length;
      }
    }
  }
  assert.ok(led > 0, 'a price-led direction is still dealt');
  // A kept direction that leads with prices takes the place.
  for (const seed of seeds(20, 'pkeep')) {
    const d = deal(lib, opts({ seed, n: 2, trade: ['bakery'], keep: ['ruled-offer'] }));
    assert.ok(d.directions.every((x) => !pricesLead(x)), seed);
  }
});

test('a face whose zero is slashed or dotted is never the display or text face; it may still be a mono third face for code', () => {
  const marked = lib.faces.filter((f) => f.markedZero).map((f) => f.id);
  assert.ok(marked.includes('hubot-sans'), 'hubot-sans is marked');
  for (const trade of BUILD_TRADES) for (const tone of ['calm', 'lively', 'bold'] as const) {
    for (const seed of seeds(10, 'zero' + trade.join('-') + tone)) {
      for (const o of [{}, { allow: ['mono'] }, { selfHost: true }]) {
        for (const x of deal(lib, opts({ seed, tone, trade, n: 6, ...o })).directions) {
          assert.ok(!x.faces.display.markedZero && !x.faces.text.markedZero, `${seed}: ${x.pairing.id}`);
          assert.notEqual(x.pairing.id, 'hubot-sans-solo');
        }
      }
    }
  }
  let accent = 0;
  for (const seed of seeds(60, 'zcode')) for (const x of deal(lib, opts({ seed, n: 6, needs: ['code', 'full-bleed-photo'] })).directions) if (x.faces.accent?.markedZero) accent++;
  assert.ok(accent > 0, 'a marked mono face can still be the third face for code');
  assert.match(cli(['list', 'fonts', '--tag', 'marked-zero']).out, /Hubot Sans/);
});

test('a one-page site (the default) is never dealt a sitemap footer; --pages many may be', () => {
  let many = 0;
  for (const trade of BUILD_TRADES) for (const seed of seeds(10, 'foot' + trade.join('-'))) {
    for (const x of deal(lib, opts({ seed, trade, n: 6 })).directions) assert.notEqual(x.footer.id, 'footer-sitemap', seed);
    for (const x of deal(lib, opts({ seed, trade, n: 6, pages: 'many' })).directions) if (x.footer.id === 'footer-sitemap') many++;
  }
  assert.ok(many > 0);
  assert.equal(cli(['directions', '--pages', 'many', '--seed', '1']).code, 0);
  assert.equal(cli(['directions', '--pages', 'some']).code, 1);
});

// ---- the motion set ----------------------------------------------------------------

test('motion.json: 8 to 12 distinct options per kind, well formed, one rise per kind, a reduced-motion end state and safe properties', () => {
  const items = lib.motion ?? [];
  const others = new Set([...lib.heroes, ...lib.sections, ...lib.pairings, ...lib.faces, ...lib.nav, ...lib.footers, ...(lib.concepts ?? []), ...GROUNDS, ...SHAPES].map((x) => x.id));
  const ids = new Set<string>();
  for (const m of items) {
    assert.ok(!ids.has(m.id) && !others.has(m.id), m.id);
    ids.add(m.id);
    assert.ok((MOTION_KINDS as readonly string[]).includes(m.kind), m.id);
    assert.ok(m.name && m.sees && m.build, m.id);
    assert.ok(m.tempers.length && m.tempers.every((t) => ['gentle', 'composed', 'lively'].includes(t)), m.id);
    assert.ok(m.levels.length && m.levels.every((l) => ['moment', 'showpiece'].includes(l)), m.id);
    assert.match(m.build, /Reduced motion: /, m.id);
    assert.doesNotMatch(`${m.sees} ${m.build}`, /blur|flash|bounce|filter:|letter-spacing to|spring/i, m.id);
  }
  for (const kind of MOTION_KINDS) {
    const of = items.filter((m) => m.kind === kind);
    assert.ok(of.length >= 8 && of.length <= 12, `${kind}: ${of.length}`);
    assert.equal(of.filter((m) => m.rise).length, 1, `${kind} has one rise option`);
    for (const t of ['gentle', 'composed', 'lively'] as const) {
      assert.ok(of.filter((m) => m.tempers.includes(t) && m.levels.includes('moment')).length >= 4, `${kind} ${t}`);
    }
  }
});

test('explicit motion gets options fitted to the temperament and level without repeating the same rise or fade', () => {
  let headingsRise = 0;
  let total = 0;
  for (const trade of BUILD_TRADES) for (const motion of ['moment', 'showpiece'] as const) for (const temper of [null, 'gentle', 'composed', 'lively'] as const) {
    for (const seed of seeds(4, 'mo' + trade.join('-') + motion + temper)) {
      const d = deal(lib, opts({ seed, trade, motion, temper, n: 3 }));
      const t = temperFor(trade, temper);
      const level = motionFor(trade, motion);
      for (const x of d.directions) {
        const ms = x.motionSet!;
        assert.ok(ms, seed);
        for (const k of MOTION_KINDS) {
          assert.equal(ms[k].kind, k);
          assert.ok(ms[k].tempers.includes(t), `${seed} ${t}: ${ms[k].id}`);
          assert.ok((ms[k].levels as string[]).includes(level), `${seed} ${level}: ${ms[k].id}`);
          assert.ok(x.record.includes(ms[k].id), 'the motion set is in the record line');
        }
        assert.ok(!(ms.headings.rise && ms.pictures.rise), `${seed}: rise for both headings and pictures`);
        assert.ok([ms.headings, ms.pictures, ms.lists].filter((m) => m.id.includes('fade')).length <= 1, `${seed}: repeated fades`);
        if (x.hero.pictureFree) assert.ok(!ms.arrival.needsPicture, `${seed}: ${ms.arrival.id} on ${x.hero.id}`);
        if (ms.headings.rise) headingsRise++;
        total++;
      }
      assert.ok(new Set(d.directions.map((x) => x.motionSet!.headings.id)).size > 1, `${seed}: one headings option for all`);
    }
  }
  assert.ok(headingsRise / total < 0.25, `rise dealt for headings ${headingsRise} of ${total}`);
  const still = deal(lib, opts({ seed: '1', motion: 'still' }));
  assert.ok(still.directions.every((x) => !x.motionSet));
  assert.doesNotMatch(printDeal(still), /Motion: /);
  // Deterministic per seed.
  const options = opts({ seed: 'mz', trade: ['hotel'], motion: 'moment' });
  const a = deal(lib, options).directions.map((x) => x.motionSet);
  assert.deepEqual(a, deal(lib, options).directions.map((x) => x.motionSet));
});

test('the motion line prints as the guides expect, and list motion and show <id> work for motion options', () => {
  const out = cli(['directions', '--effort', 'studio', '--motion', 'moment', '--seed', '5', '--trade', 'bakery']).out;
  const lines = out.split('\n').filter((l) => /Motion: /.test(l));
  assert.equal(lines.length, 3);
  for (const l of lines) assert.match(l, /^ {2}Motion: {4}arrival [a-z-]+; headings [a-z-]+; pictures [a-z-]+; lists [a-z-]+$/);
  assert.match(cli(['list', 'motion']).out, /headings-baseline-wipe/);
  assert.match(cli(['list', 'motion', '--tag', 'gentle']).out, /headings-rule-then-heading/);
  const shown = cli(['show', 'pictures-slit']);
  assert.equal(shown.code, 0);
  assert.match(shown.out, /^\[motion\]/);
  assert.match(shown.out, /^build: /m);
});

test('motion leans away from what the history recorded, the way other dealt items do', () => {
  const options = opts({ seed: 'mh', trade: ['hotel'], motion: 'moment' });
  const first = deal(lib, options).directions[1]!;
  const ids = MOTION_KINDS.map((k) => first.motionSet![k].id);
  const { add, unknown } = classify(first.record, lib);
  assert.deepEqual(unknown, []);
  assert.deepEqual(add.motion, ids);
  const h = addBuild(emptyHistory(), add, '2026-12-01');
  let withH = 0;
  let without = 0;
  for (const seed of seeds(120, 'mh')) {
    for (const x of deal(lib, { ...options, seed }, h).directions) withH += MOTION_KINDS.filter((k) => ids.includes(x.motionSet![k].id)).length;
    for (const x of deal(lib, { ...options, seed }).directions) without += MOTION_KINDS.filter((k) => ids.includes(x.motionSet![k].id)).length;
  }
  assert.ok(withH < without, `${withH} vs ${without}`);
  // A kept direction's motion is dealt away from too.
  const again = deal(lib, { ...options, seed: 'mh2', n: 2, kinds: ['picture-led', 'expressive'], keep: first.record });
  for (const x of again.directions) assert.notEqual(x.motionSet!.headings.id, first.motionSet!.headings.id);
});

// ---- faults from five real builds ---------------------------------------------------

const HIDES = /clip-path|mask|overflow:clip|opacity 0|scale\(|scaleX\(0\)|scaleX\/scaleY 0|::after|translate/i;

test('every motion option that hides its target says to watch a wrapper and animate a child, hidden only once script marks the page', () => {
  const hiding = (lib.motion ?? []).filter((m) => HIDES.test(m.build));
  assert.ok(hiding.length >= 30, `${hiding.length} hiding options`);
  for (const m of hiding) {
    assert.match(m.build, /wrapper/i, m.id);
    assert.match(m.build, /child/i, m.id);
    assert.match(m.build, /never clip or hide the observed element/i, m.id);
    assert.match(m.build, /only once script has marked <html>/i, m.id);
  }
});

test('no arrival delays, fades in or moves the action or a form, and the deal says the dealt arrival replaces a hero\'s own', () => {
  for (const m of (lib.motion ?? []).filter((x) => x.kind === 'arrival')) {
    // Any mention of the action must keep it in place.
    for (const sentence of `${m.sees} ${m.build}`.split(/(?<=[.;])\s/)) {
      if (/\baction\b/.test(sentence)) assert.match(sentence, /there from the first frame|in place from the first frame|never animated|take no part|never moves|never under it|never over|never on a block|first frame/, `${m.id}: ${sentence}`);
    }
    assert.doesNotMatch(`${m.sees} ${m.build}`, /then the action|the action (fades|rises|slides|drops)/, m.id);
  }
  for (const h of lib.heroes) {
    assert.doesNotMatch(h.arrival, /^If no motion set is dealt: /, h.id);
    if (!h.moves && !h.needs.includes('video')) {
      assert.doesNotMatch(`${h.arrival} ${h.firstScroll} ${h.pointer}`, /\b(?:fades?|slides?|rises?|drifts?|parallax|zooms?|scales?|staggers?)\b/i, h.id);
    }
    assert.doesNotMatch(h.arrival, /action (and [a-z ]+ )?fades?|and the action fade|then the action/i, h.id);
    // No hero asks for a loader: the temperaments forbid one below showpiece.
    for (const field of [h.arrival, h.layout, h.build]) if (/loader/i.test(field)) assert.match(field, /no loader|behind a loader/i, h.id);
  }
  const out = printDeal(deal(lib, opts({ seed: '3', trade: ['bakery'], motion: 'moment' })));
  assert.equal(out.split('The dealt arrival replaces any arrival a hero describes').length - 1, 1);
});

test('collage-regroup keeps the words clear of the pictures; ruled-offer rows are real link boxes and say how pictures fit', () => {
  const c = lib.heroes.find((h) => h.id === 'collage-regroup')!;
  assert.doesNotMatch(c.layout, /around a headline/);
  assert.match(c.layout, /clear above or below the collage/);
  assert.match(c.layout, /never cut a word/);
  const r = lib.heroes.find((h) => h.id === 'ruled-offer')!;
  assert.doesNotMatch(r.build, /\.offer a\{display:contents\}/);
  assert.match(r.build, /whole row is the link/);
  assert.match(r.layout, /minimal does not mean no picture/);
});

test('no dealt section asks for a pinned, scrubbed or stepped sequence unless it is the opt-in kind', () => {
  for (const x of lib.sections) {
    if (OPT_IN_SECTION_CLASSES_TEST.includes(sectionClass(x))) continue;
    const t = `${x.layout} ${x.designed} ${x.phone}`;
    assert.doesNotMatch(t, /as the page scrolls|step by step|tick as they enter|scrub/i, x.id);
  }
  assert.match(lib.sections.find((x) => x.id === 'process-checklist')!.layout, /never tied to the scroll position, never pinned/);
});
const OPT_IN_SECTION_CLASSES_TEST = ['sticky-steps', 'timeline'];

test('record takes a planner\'s own concept as concept:own:<short-name>, project only, and the history reads it back', () => {
  const dir = tmp();
  try {
    const file = path.join(dir, 'history.json');
    const globalFile = path.join(dir, 'global.json');
    const r = cli(['record', '--history', file, `--global-history=${globalFile}`, 'concept:own:tide-table', 'one-motif']);
    assert.equal(r.code, 0, r.out);
    const h = readHistory(file);
    assert.deepEqual(h.concepts.map((e) => e.id), ['own:tide-table', 'one-motif']);
    assert.ok(!JSON.stringify(readHistory(globalFile)).includes('own:'));
    assert.equal(cli(['directions', '--history', file, '--seed', '2']).code, 0);
    assert.ok(deal(lib, opts({ seed: '2' }), h).directions.length === 3);
    const bad = cli(['record', '--history', file, 'concept:own:Tide Table']);
    assert.match(bad.out, /Not in the library, not recorded: concept:own:Tide Table/);
    assert.match(cli(['--help']).out, /concept:own:<short-name>/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('a concept is dealt only to a kind it lists, or the Notes say why; the re-deal path too', () => {
  for (const trade of BUILD_TRADES) for (const seed of seeds(6, 'ck' + trade.join('-'))) {
    const runs = [deal(lib, opts({ seed, trade })), deal(lib, opts({ seed, trade, n: 1, kinds: ['expressive'], keep: deal(lib, opts({ seed, trade })).directions[0]!.record }))];
    for (const d of runs) for (const x of d.directions) {
      if (!x.concept || x.concept.kinds.includes(x.kind)) continue;
      assert.ok(d.notes.some((n) => n.startsWith(`Direction ${x.label} (${x.kind}): no concept of its kind`)), `${seed} ${x.label} ${x.kind}: ${x.concept.id}`);
    }
  }
});

test('a concept that sets the display weight prints it in the Type line, in place of the pairing\'s', () => {
  const light = lib.concepts!.find((c) => c.id === 'large-and-light')!;
  assert.deepEqual(light.weight, [300, 400]);
  let seen = 0;
  for (const seed of seeds(200, 'wt')) {
    const d = deal(lib, opts({ seed, n: 3 }));
    for (const x of d.directions) {
      if (!x.concept?.weight) continue;
      seen++;
      assert.match(x.typeSetting, /^at 300-400 \(the concept's weight, never bold/, `${seed}: ${x.typeSetting}`);
      assert.ok(x.faces.display.weightExtremes.light <= 400 || /swap the display face/.test(x.typeSetting), `${seed}: ${x.faces.display.id}`);
    }
  }
  assert.ok(seen > 0, 'a weight-setting concept was dealt');
});

test('the Notes say once that a concept setting the grounds outranks the dealt ground; committed-colour has an answer for a tool or studio', () => {
  let hits = 0;
  for (const seed of seeds(40, 'gp')) {
    const d = deal(lib, opts({ seed }));
    const n = d.notes.filter((x) => x.startsWith('Where a concept sets the grounds')).length;
    assert.ok(n <= 1);
    hits += n;
  }
  assert.ok(hits > 0);
  assert.match(GROUNDS.find((g) => g.id === 'committed-colour')!.does, /never from the work it shows/);
});
