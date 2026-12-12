# Stage 5: the rest of the page, the loop, the record

**If `.argus/run.md` exists, read it first**, and again after any compaction.

Produces: the section and motion plans, every section, the rounds, `DESIGN.md` completed, the history recorded, the report. Start only once the first screen, built alone, has passed its bar.

## The section plan

Before building, reread `compose.md`, "Down the page", and write one row per section:

```
Section | Answers | Its one thing (kit) | Volume | Layout | Words | Motion
```

- **The plan makes the whole argument**, in the order in `convert.md`, "The order of the argument", with proof and the answered objections beside the claims they support.
- **Volume and layout**: each row loud, quiet or dense, no three neighbours alike; each layout named, chosen by the content's shape from the dealt sections, and different from its neighbours'.
- **A picture-led page plans its pictures here**: the Layout cell of each picture section names the photograph, its crop and its share of the screen; add the shares up, and replan if they come to under half the page below the first screen.
- **Each section has one thing**: a picture, a drawing, a ruled table or a statement, with a short heading, a sentence or two and at most one action; or one device where it beats a list (a comparison, a worked example, a control that recalculates). One subject gives the eye somewhere to land; stacked blocks read as assembled. Questions and answers stay readable text, in plain disclosure rows.
- **The plan marks the one or two moments**; every other section is well set in the first screen's type, colour and spacing. A process drawn as a line, ruler or track with steps or times along it is a timeline, scrolling or not: only with `--allow timeline`; otherwise a sentence or a short ruled list (`bespoke.md`).
- **The frame does not compete.** Navigation, buttons and body text serve; colour, material, detail and motion go where the eye is meant to stop. That does not mean pale or sparse: a page may be dense, dark or saturated, as long as the moments lead.
- **The header comes from this plan**: two to four links to sections worth jumping to, in the plan's words, plus the one thing this visitor looks for first (the phone, booking, the basket).
- **Long is fine; crowded is not.** Fix a crowded page by cutting words, splitting or merging sections, never by stripping a section's picture.

## The motion plan

Written now, in `run.md`. **Name the level the owner chose** (`showpiece.md`, "Pick the level"): **still**, **moment** or **showpiece**. Unless still, it starts from the dealt set: the four ids from the direction's `Motion:` line (arrival, headings, pictures, lists), each built from `deal.js show <id>` and held down the page, with any swap and why (`motion.md`). Then one line each (`motion.md`, "How much" and "Effects"): any other reveal (a rule draws); the hover, focus and press of every kind of control, each showing or changing something; and the page's choreographed moment, tied to its idea and made by hand for this subject (`bespoke.md`). A quiet direction moves less and more softly; it still moves. Nothing moving crosses content, and reduced motion gets finished static states. If the owner chose still, set `data-argus-motion="still"` on `<html>`.

A **showpiece** plan also lists, one line each and each from its starter (`assets/showpiece/`): the scenes (one to three, with their beats), the preloader (or why none), the page transitions, the one WebGL layer (or none) and the toy (or none), within `showpiece.md`, "The floor holds at both levels".

## Building

Build each section to the first screen's finish, copy before layout (`convert.md`). Use the project's own framework, components and dev server; check the built output too when the project has a build step (`verify.md`, "Capture"). Deliver photographs with `photos.js deliver <dir>` and the loading attributes in `pictures.md`, "Delivery".

## The rounds

Up to three look-and-fix rounds (`verify.md`, "A round"), stopping when a round is not better. Round 1 also carries these passes; add every failure to the round's one list:

- **The section pass**, each section at both widths: one thing, the frame not competing? Something to look at, sharp, at the first screen's finish? Its layout the plan's, different from its neighbours'? Motion visible without script, with a reduced-motion version? The action the same words and working? Every header link real? Then the habitual set: a pale cream ground, text left and picture right, small caps labels over headings, a monospace "designation" face, numbered equal cards, a step timeline. Three or more present means changing the skeleton or the type and ground, not the details.
- **The swap test** from the bar, on the whole page: strengthen what fits any business with something only this one has, never with props.
- **The content pass** (`convert.md`) and **the scroll test** (`flow.md`) on fresh full-page, `--hover` and `--frames` captures, before the reviewer sees the page.
- **The motion capture**, for every page not still: `shot.js <url> --arrival --scenes --hover "<the action>" --motion-metrics --fallbacks --interrupt "<each control that opens, closes or switches>"`, plus `--transition "text=<link>"` over http, and `--perf-scroll` for a showpiece (`verify.md`, "Motion capture"). Read every contact sheet; a flag is a prompt, the sheet is the evidence. A dead arrival or moment, or a `motionless-page` finding, is a fault to fix.

**The reviewer** gets only the captures, the brief lines and `review.md` ("As the loop's reviewer"); never your direction or intent, so it judges what is there. Without subagents, review the captures yourself as a separate pass, findings written before fixing, and say so.

**Keep the best version.** Save each round's captures and changed files (`.argus/rounds/<n>/`). If a round looks worse than the last, go back to the better one; a louder page is not a better one, and neither is a barer one.

**The finishing pass**, after the last round: `finish.md`, in its order. Before the final look, `run.md` shows the motion level with every part of its plan seen moving, every contact sheet read, the in-between widths (768, 820, 1024) checked, and what the finishing pass changed.

## The record

After the loop, complete `DESIGN.md` with what was built: final tokens and values, type families and sizes, spacing and radii, components and where they live, the motion as built, each image's source and licence, and any decision that changed and why. Then record what was **built**, not what was dealt, each swapped hero, section or pairing replaced by the one built: `node "<skill>/scripts/deal.js" record --history .argus/history.json <ids>`. It rejects ids not in the library (most likely a typo); a section made for this page is recorded as `section:<name>`. Rewrite `run.md` as finished, and say in the report what was written.

## What to read

- **Whole**: `finish.md`, at the finishing pass; `showpiece.md`, for a showpiece.
- **In part**: `showpiece.md`, "Pick the level"; `motion.md`, "How much" and "Effects"; `flow.md`, "Continuity" (the Section variety paragraph) and "The scroll test"; `verify.md`, "A round"; `layout.md`, "Space" and "Sections", for spacing; `convert.md`, "The content pass".
- **Query**: `deal.js show <id>` and `deal.js list sections --tag <x>`.
