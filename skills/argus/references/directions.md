# Stage 3: directions, dealt and chosen by looking

**If `.argus/run.md` exists, read it first**, and again after any compaction or when resuming.

Produces: the dealt directions, the roughs, the choosing page, the pick, and the direction in `DESIGN.md` and `run.md`.

**For any new site or page, the roughs (the number the owner chose: 1, 3 or 5) and the choosing page are always built, and the build stops for the owner's pick** whatever the scale: for a site of many pages, still only the home page's first screen. Skipped only when the owner's request says so in words ("don't ask", "no questions", "just build", "decide yourself") or the run is unattended: then you pick by the rule below, write `Picked by: builder` with the reason in `run.md`, and say so first thing in the report.

## Dealing

`node "<skill>/scripts/deal.js" directions` deals each direction its kind, a **concept** (drawn at random from those that fit the business, never one this project was shown before), a hero composition and its structure class, a type pairing, a ground, a shape and candidate sections, all different across the set. It is run once the kit is written (`ideas.md`). Motion is not dealt (`motion.md`).

The owner's words are filters, applied first: `--no` with what they said would be wrong (`--no dark,serif,sticky-steps`), `--taste light|dark`, `--tone calm` (nothing loud), `--trade` (nothing its data says fails for this business). Pass `--picture` from the picture line and `--needs` naming assets you have (`form-in-hero` when a form or tool must sit beside the headline). Four habits are dealt only when asked: `--allow side-by-side`, `--allow sticky-steps`, `--allow timeline` when the owner asked for one, `--allow mono` (or `--needs code`) for code or technical data the page really has.

**The concept is the idea; the rest is how it could be carried.** Where the dealt hero, ground or shape fights the concept, the concept wins: swap the item (`deal.js list`) and note it. **Swap for a reason** (the taste, the idea, the pictures) and note it; a swapped hero never takes a structure another direction uses. **Never swap to a side-by-side composition** (text beside a picture, device or drawing, or words as a column in one half of a full picture) unless the owner asked for one or a form or tool must sit beside the headline, and never add a pinned step sequence or scroll timeline unasked: every generated page falls into them.

**Every direction is one you would ship.** A kind is a starting point, not a quota: minimal means few elements, not no picture, and when pictures exist every direction uses them. A dealt kind that does not suit this visitor (a bare list for a frightened patient, a loud idea for a law firm) is replaced by a second direction of a kind that does. The owner should find it hard to choose.

## Remembered for

Each rough must pass this before it is shown: look at its capture for five seconds, look away, and say in four words what you would tell a friend ("the words on her wall", "the blush-pink one", "that garden through the windows"). "A clean hotel site" is a fail: the concept is not on the screen yet, so commit further (the picture larger, the colour over the whole section, the type bigger and lighter) until the answer is the concept's "remembered for". Then ask the second question: **would an owner choose this over a plain, well-made site?** A device laid over the content (a gimmick, a costume, a format borrowed from print) fails it; a look made of the business's own place, people, product and words passes.

## What must differ

**At most one direction in a set leads with a price list or a figure**, however loud the brief is about prices; the others carry the price as one line. A look that asks for a picture or an object gets one, never a list standing in for it.

The ideas differ in what they are: what leads the first screen and how much is on it. Two built around one object are one; three palettes on one structure are one; so are three pale or cream pages: the grounds differ in value, not only in tint. A dark ground needs a reason from when the thing is used, or dark photographs.

## The roughs

Build the **first screen only** of each as one file in the project's `.argus/roughs/` folder (`a.html`, `b.html`, `c.html`), each composed with `compose.md` (what leads, the scale gap, the one relationship): a headline from the brief, the real action, its own header, its picture from the shared batch. **Build them at the same time when the tool has subagents** (one each, given the brief, the kit, its dealt direction with its concept, its picture and the shared standard below), otherwise one after another. A rough is five to eight minutes of work, not a page. **A direction dealt a `Whole` line is built as that line says**: one image filling the screen with the words on it, nothing added to hold them; a rough that grows a bar, band, panel or frame has failed its deal and is rebuilt before it is shown.

**Sketches, when the tool can generate images.** Showing the set then takes a minute: generate one picture per direction of its first screen at 1440 by 900 (the concept made from the kit, the real headline, the palette, the type's character), save them beside the choosing page and list each with `"image": "a.png"` in place of `"file"`. The page marks them as sketches. The owner picks one or two; only those get an HTML rough, with the sketch as its target, and the owner confirms from the rough, because a generated picture promises type and detail a real page may not match. Say where the rough differs from its sketch.

**One look-and-fix pass each**: `shot.js .argus/roughs/a.html --widths 1440,390` (its captures go to `shots/roughs-a/`), then fix whatever keeps it from the shared standard: readable in five seconds, its picture sharp, nothing colliding. One pass, not a loop: a rough that still fails is replaced, or the set shows fewer and says why; never a foil.

## The choosing page

Copy `assets/compare.html` to `.argus/roughs/index.html` and write the list into the page, between its `argus:directions` markers, so it opens from a file as well as from a server. Each `file` is the rough's own `.html` file beside the choosing page: `"a.html"`, never a folder or a path from the project root. Open the page as a file, or serve `.argus/roughs/` itself; a server for the site's own folder cannot reach it.

```json
[{ "file": "a.html", "name": "Harbour Instruments", "kind": "minimal", "idea": "The sentence: what leads and why",
   "palette": ["#ground", "#ink", "#accent"], "type": "Display over Body",
   "remembered": "the four words a visitor would say", "risk": "the trade-off it makes, plainly", "tag": "" },
 { "file": "b.html", "...": "..." }, { "file": "c.html", "...": "..." }]
```

`tag` is `"pick"` or `""`. Then **look at it first**: `shot.js .argus/roughs/index.html --full --widths 1440`, and read the capture. Every card must show its rough.

- **Your recommendation** (the `"pick"` tag), by looking: which fits what the owner said they like and this business's visitors; which a visitor would remember; which can carry every section. When two are close, take the less familiar one; say why in `run.md`.
- **Default looks**: a rough that shares three features with a whole default look nobody chose (`faults.md`) goes back to its idea.
- **A mix is allowed**: say what came from where.
- **Show the owner and stop**: give the choosing page's address, then ask with the question tool when there is one (each direction's name, kind, idea and trade-off, plus "mix" and "change something"). Set `Picked by: waiting` and build nothing more until they answer.
- **Record what was shown**, picked or not: `deal.js record --history .argus/history.json <each shown concept id>`, so the next deal draws others.
- **A new set** on request (calmer, bolder, more pictures): `deal.js directions --keep "<the pick's record ids>" --n 2 ...` re-deals the others away from the pick, or deal afresh with another `--seed`. Add the rejected to "Tried".

## The direction

Write the chosen direction as one record, to `run.md` and to `DESIGN.md` ("Direction"):

```
Kind:      minimal, picture-led or expressive
Concept:   the dealt concept's id (or "own"), and what it is made of here
Signature: what the site is remembered for, and the four or more places it returns (header, a section, the form, the footer, small things)
Idea:      what leads the first screen and why it convinces this visitor; the headline
Kit:       the items the page shows, the hero's first
Voice:     how the business sounds and behaves, from the owner's answers, in plain words
Source:    where the colour and light come from: the main picture, or a named material
Moments:   the one or two places the page gets rich, and what each shows
Only here: one fact or detail only this business has (a price, a place, an hour, a number)
Dealt:     hero (and its structure), pairing, ground, shape (ids); any swap and why
Structure: the fingerprint (ideas.md)
Palette:   token roles with values, sampled from the main picture (photos.js palette) or the Source line
Type:      display and body; display size, weight, tracking
Pictures:  the picture line, each picture's rung (pictures.md), the one treatment (or none)
Motion:    the level; unless still, the arrival, reveals, hovers and moment (motion.md)
Header:    links from the section plan, its one extra item, its scroll form
Refuses:   two or three things, from what the owner said would be wrong
```

If it could describe another industry, it is a mood: make the Idea and Only here lines specific. In `DESIGN.md` add "Tried", with each unchosen direction's kind, fingerprint, colour strategy and main hue.

## What to read

- **Whole**: `compose.md`.
- **In part**: `faults.md`, "Whole default looks"; `colour.md`, "Choosing colour"; `type.md`, "Choosing"; `heroes.md`, "Choosing a composition".
- **Query**: `deal.js show <id>` for every dealt item, `deal.js list` for swaps.
