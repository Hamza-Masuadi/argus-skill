# Stage 3: directions, dealt and chosen by looking

**If `.argus/run.md` exists, read it first**, and again after any compaction.

Produces: the dealt directions, the roughs, the choosing page, the pick, and the direction in `DESIGN.md` and `run.md`.

**For any new site or page, the roughs (the number the owner chose: 1, 3 or 5) and the choosing page are always built, and the build stops for the owner's pick**, whatever the scale (for many pages, only the home page's first screen). Only when the owner said in words not to ask, or the run is unattended, pick by "Your recommendation" below, write `Picked by: builder` with the reason in `run.md`, and say so first thing in the report.

## Dealing

`node "<skill>/scripts/deal.js" directions` deals each direction its kind, a **concept** (at random from those that fit the business, never one this project was shown before), a hero composition and its structure class, a type pairing, a ground, a shape and candidate sections, all different across the set. Unless the level is still, it also deals a `Motion:` line: an arrival and one reveal each for headings, pictures and lists, fitted to the temperament (`motion.md`); this arrival replaces any the hero's build notes describe.

The owner's words filter first: `--no` with what they said would be wrong (`--no dark,serif,sticky-steps`), `--taste light|dark`, `--tone calm` (nothing loud), `--trade` (nothing its data says fails for this business). Pass `--picture` from the picture line, adding `,artwork` only when drawings can really be made (a generation tool, or the owner's own), `--pages many` for a site of several pages, and `--needs` naming assets you have (`form-in-hero` when a form or tool must sit beside the headline). The opt-in habits are dealt only when asked: `--allow side-by-side`, `--allow sticky-steps`, `--allow timeline`, and `--allow mono` (or `--needs code`) for code or technical data the page really has.

**The concept is the idea; the rest is how it could be carried.** A ground or shape that fights the concept may be swapped (`deal.js list`), the reason noted. **A dealt hero is swapped only when it cannot be built with what exists** (no such picture can be found), never for variety or because the concept leads with words, and a `whole` hero only for another `whole` one. A pairing that truly cannot work is re-dealt, not swapped by hand: `deal.js directions --keep "<the other directions' Record ids>" --n 1 --kinds <its kind>`. A swapped hero never takes another direction's structure, nor becomes side-by-side (`heroes.md`, H11, including words as a column in one half of a full picture) unless asked.

**Every direction is one you would ship**, so the owner finds it hard to choose. Minimal means few elements, not no picture: when pictures exist every direction uses them. A dealt kind that does not suit this visitor (a loud idea for a law firm) is replaced by a second of a kind that does.

## Remembered for

Before a rough is shown, look at its capture for five seconds, look away, and say in four words what you would tell a friend ("the words on her wall"). "A clean hotel site" fails: commit further (the picture larger, the colour over the whole section, the type bigger and lighter) until the answer is the concept's "remembered for". Then: **would an owner choose this over a plain, well-made site?** A device laid over the content (a gimmick, a costume, a format borrowed from print) fails; a look made of the business's own place, people, product and words passes.

## What must differ

The directions differ in what leads the first screen and how much is on it. Two may both open on a whole-screen picture when the picture, its crop and the type on it differ (the dealer gives them different structures): that is not a duplicate. Two built around one object are one, as are three palettes on one structure or three pale or cream pages: grounds differ in value, not only tint. A dark ground needs a reason from when the thing is used, or dark photographs. **At most one direction leads with a price list or a figure**, however loud the brief; the others carry the price as one line. A look that asks for a picture or an object gets one, not a list instead.

## The roughs

Build the **first screen only** of each as one file in `.argus/roughs/` (`a.html`, `b.html`, `c.html`), composed with `compose.md` to rough finish: a headline from the brief, the real action, its own header, its picture from the shared batch, its dealt arrival. **Build them at the same time when the tool has subagents** (one each, given the brief, kit, direction, picture and the shared standard below), otherwise in turn. A rough is five to eight minutes of work, not a page. **A direction dealt a `Whole` line is built as that line says**: one image filling the screen with the words on it; a rough that grows a bar, band, panel or frame to hold them is rebuilt before it is shown.

**Sketches, when the tool can generate images.** Generate one 1440 by 900 picture of each first screen (concept, real headline, palette, the type's character), save them beside the choosing page and list each with `"image": "a.png"` in place of `"file"`. Only the one or two picked get an HTML rough, which the owner confirms, since a generated picture promises detail a page may not match; say where the rough differs.

**One look-and-fix pass each**: `shot.js .argus/roughs/a.html --widths 1440,390 --check --out .argus/shots/rough-a`, then fix it to the shared standard: readable in five seconds, its picture sharp, nothing colliding. A rough that still fails is replaced, or the set shows fewer and says why; never a foil.

## The choosing page

Copy `assets/compare.html` to `.argus/roughs/index.html` and write the list between its `argus:directions` markers, so it opens from a file. Each `file` is the rough's `.html` beside it: `"a.html"`, never a folder or a path from the project root. Open it as a file, or serve `.argus/roughs/` itself; a server for the site's folder cannot reach it.

```json
[{ "file": "a.html", "name": "Harbour Instruments", "kind": "minimal", "idea": "The sentence: what leads and why",
   "palette": ["#ground", "#ink", "#accent"], "type": "Display over Body",
   "remembered": "the four words a visitor would say", "risk": "the trade-off it makes, plainly", "tag": "" },
 { "file": "b.html", "...": "..." }, { "file": "c.html", "...": "..." }]
```

`tag` is `"pick"` or `""`. Then **look at it**: `shot.js .argus/roughs/index.html --full --widths 1440`; every card must show its rough.

- **Your recommendation** (the `"pick"` tag), by looking: which fits the owner's taste and these visitors, which would be remembered, which can carry every section. When two are close, take the less familiar; say why in `run.md`.
- **Default looks**: a rough sharing three features with a whole default look nobody chose (`faults.md`) goes back to its idea.
- **Show the owner and stop**: give the choosing page's address, then ask with the question tool when there is one (each direction's name, kind, idea and trade-off, plus "mix" and "change something"; for a mix, say what came from where). Set `Picked by: waiting` and build nothing more until they answer.
- **Record what was shown**, picked or not: `deal.js record --history .argus/history.json <each shown concept id>` (an own concept as `concept:own:<short-name>`), so the next deal draws others.
- **A new set** on request (calmer, bolder, more pictures): `deal.js directions --keep "<the pick's record ids>" --n 2 ...` re-deals the others away from the pick, or deal afresh with another `--seed`. Add the rejected to "Tried".

## The direction

Write the chosen direction as one record, to `run.md` and `DESIGN.md` ("Direction"):

```
Kind:      minimal, picture-led or expressive
Concept:   the dealt concept's id (or "own"), and what it is made of here
Signature: what the site is remembered for, and the four or more places it returns
Idea:      what leads the first screen and why it convinces this visitor; the headline
Kit:       the items the page shows, the hero's first
Voice:     how the business sounds and behaves, from the owner's answers
Source:    where the colour and light come from: the main picture, or a named material
Moments:   the one or two places the page gets rich, and what each shows
Only here: one fact only this business has (a price, a place, an hour)
Dealt:     hero (and its structure), pairing, ground, shape (ids); any swap and why
Structure: the fingerprint
Palette:   token roles with values, from the main picture (photos.js palette) or Source; several strong colours as one family (--set N; colour.md, C23)
Type:      display and body; display size, weight, tracking
Pictures:  the picture line, each picture's rung, the one treatment (or none)
Motion:    the level; unless still, the dealt Motion line (any swap and why), hovers and moment
Header:    links from the section plan, its one extra item, its scroll form
Refuses:   two or three things, from what the owner said would be wrong
```

If it could describe another industry, make the Idea and Only here lines specific. In `DESIGN.md` add "Tried", with each unchosen direction's kind, fingerprint, colour strategy and main hue.

## What to read

- **Whole**: `compose.md`.
- **In part**: `faults.md`, "Whole default looks"; `colour.md`, "Choosing colour"; `type.md`, "Choosing"; `heroes.md`, "Choosing a composition".
- **Query**: `deal.js show <id>` for every dealt item, `deal.js list` (`list motion`) for swaps.
