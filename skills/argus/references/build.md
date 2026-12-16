# Stage 5: the rest of the page, the loop, the record

**If `.argus/run.md` exists, read it first**, and again after any compaction.

Produces: the page, its verification and the record. Work within the effort chosen in `SKILL.md`. Only Studio checks the first screen separately.

## The section plan

Before building, reread `compose.md`, "Down the page", and write one row per section:

```
Section | Answers | Its one thing (kit) | Volume | Layout | Words | Motion
```

- **The plan makes the whole argument**, in the order in `convert.md`, "The order of the argument", with proof and the answered objections beside the claims they support.
- **Volume and layout**: each row loud, quiet or dense, no three neighbours alike; each layout named, chosen by the content's shape from the dealt sections, and different from its neighbours'.
- **A picture-led page plans its pictures here**: name the subject and crop where each picture adds information. No minimum share of the page.
- **Each section has one thing**: a picture, a drawing, a ruled table or a statement, with a short heading, a sentence or two and at most one action; or one device where it beats a list (a comparison, a worked example, a control that recalculates). One subject gives the eye somewhere to land; stacked blocks read as assembled. Questions and answers stay readable text, in plain disclosure rows.
- **The plan marks the one or two moments**; every other section is well set in the first screen's type, colour and spacing. A process drawn as a line, ruler or track with steps or times along it is a timeline, scrolling or not: only with `--allow timeline`; otherwise a sentence or a short ruled list (`bespoke.md`).
- **The frame does not compete.** Navigation, buttons and body text serve; colour, material, detail and motion go where the eye is meant to stop. That does not mean pale or sparse: a page may be dense, dark or saturated, as long as the moments lead.
- **The header comes from this plan**: two to four links to sections worth jumping to, in the plan's words, plus the one thing this visitor looks for first (the phone, booking, the basket).
- **Long is fine; crowded is not.** Fix a crowded page by cutting words, splitting or merging sections, never by stripping a section's picture.

## The motion plan

Default to responsive controls and native scrolling. If motion clarifies something, name what changes and why (`motion.md`, M0). Use only the relevant suggestions from the direction's `Motion:` line. Do not add effects to clear a warning. Nothing moving crosses content; reduced motion gets the finished state.

For a requested **showpiece**, list the scenes or effects that support the brief and their fallbacks (`showpiece.md`, "The floor holds at both levels").

## Building

Build each section to the first screen's finish, copy before layout (`convert.md`). Use the project's own framework, components and dev server; check the built output too when the project has a build step (`verify.md`, "Capture"). Deliver photographs with `photos.js deliver <dir>` and the loading attributes in `pictures.md`, "Delivery".

## The rounds

Use `SKILL.md` section 5 and `verify.md`, "A round". Use the first round's captures for these passes; add only demonstrable problems to its list:

- **The section pass**: is the subject clear, the layout appropriate, the action consistent and working? Every link real? Content visible without script and with reduced motion? Apply `faults.md`, "The subtraction pass", including headings, labels, buttons and copy.
- **The swap test** from the bar, on the whole page: strengthen what fits any business with something only this one has, never with props.
- **The content pass** (`convert.md`) and **the scroll test** (`flow.md`) on the full-page captures.
- **Motion actually used**: add relevant flags to the same run (`verify.md`, "Motion capture"). Read each contact sheet. A flag is a prompt; check against the requested behaviour.

**Studio's reviewer** gets only captures, brief lines and `review.md` ("As the loop's reviewer"); never the intended effect. In Standard or without subagents, judge the captures yourself and list findings before fixing.

**Keep the best version.** For multiple rounds save evidence under `.argus/rounds/<n>/`. Undo only your own regressions, never the owner's edits.

**The finishing pass**: use `finish.md` on the areas in scope. Record what changed and what was actually inspected.

## The record

After the loop, complete `DESIGN.md` with what was built: final tokens and values, type families and sizes, spacing and radii, components and where they live, the motion as built, each image's source and licence, and any decision that changed and why. Then record what was **built**, not what was dealt, each swapped hero, section or pairing replaced by the one built: `node "<skill>/scripts/deal.js" record --history .argus/history.json <ids>`. It rejects ids not in the library (most likely a typo); a section made for this page is recorded as `section:<name>`. Rewrite `run.md` as finished, and say in the report what was written.

## What to read

- **Whole**: `finish.md`, at the finishing pass; `showpiece.md`, for a showpiece.
- **In part**: `showpiece.md`, "Pick the level"; `motion.md`, "How much" and "Effects"; `flow.md`, "Continuity" (the Section variety paragraph) and "The scroll test"; `verify.md`, "A round"; `layout.md`, "Space" and "Sections", for spacing; `convert.md`, "The content pass".
- **Query**: `deal.js show <id>` and `deal.js list sections --tag <x>`.
