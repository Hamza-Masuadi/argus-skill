# Stage 3: directions, dealt and chosen by looking

**If `.argus/run.md` exists, read it first**, and again after any compaction.

**Standard**: one recommendation, built directly. Read "Dealing" and "The direction" only. **Studio**: `--effort studio` deals three by default; `--n` overrides the count. Only make roughs for multiple alternatives. For a site, compare the home page, not every page. A fixed look needs no deal.

## Dealing

`node "<skill>/scripts/deal.js" directions` suggests a kind, concept, first screen, type pairing, ground, shape and sections. Start with the content: choose `--kinds minimal|picture-led|expressive` if a kind already fits. For purposeful motion use `--motion moment` or `--motion showpiece`. The `Motion:` line offers options, not a list of effects to install. Without a reason to move, keep the defaults still, including when a hero describes an arrival.

The owner's words filter first: `--no dark,serif,split`, `--taste light|dark`, `--tone calm` (nothing loud), `--trade` (business fit). Pass `--picture` from the picture decision, adding `,artwork` only when available, `--pages many` for several pages and `--needs` for assets or requirements (`form-in-hero` for a form beside the headline). Only when asked: `--allow sticky-steps`, `--allow timeline`, `--allow mono` (or `--needs code` for technical data).

**Treat the deal as a starting point.** Swap a composition, face or ground when the actual material calls for it. A form and its explanation may belong side by side. A full-screen image needs a strong crop and readable text at both widths; otherwise separate the words and picture. Note the reason. To re-deal without copying the others: `deal.js directions --keep "<other Record ids>" --n 1 --kinds <kind>`.

**Every direction is one you would ship.** Replace one that does not suit this visitor. Apply the subtraction pass in `faults.md` before building and on the captures.

## Remembered for

Before a rough is shown, look at its capture for five seconds, look away, and say in four words what you would tell a friend ("the words on her wall"). "A clean hotel site" fails: commit further (the picture larger, the colour over the whole section, the type bigger and lighter) until the answer is the concept's "remembered for". Then: **would an owner choose this over a plain, well-made site?** A device laid over the content (a gimmick, a costume, a format borrowed from print) fails; a look made of the business's own place, people, product and words passes.

## What must differ

The directions differ in what leads the first screen and how much is on it. Two may both open on a whole-screen picture when the picture, its crop and the type on it differ (the dealer gives them different structures): that is not a duplicate. Two built around one object are one, as are three palettes on one structure or three pale or cream pages: grounds differ in value, not only tint. A dark ground needs a reason from when the thing is used, or dark photographs. **At most one direction leads with a price list or a figure**, however loud the brief; the others carry the price as one line. A look that asks for a picture or an object gets one, not a list instead.

## The roughs

Build the **first screen only** of each in `.argus/roughs/` (`a.html`, `b.html`, `c.html`): a headline from the brief, the real action, its own header and any picture. Keep each file self-contained or put shared files in `assets/` beside it. Show the final state immediately, even in an embedded frame with no scroll or script. **Build them at the same time when the tool has subagents**; give each the brief, kit, direction and a different filename. Only the parent runs the browser, once all files are ready.

**Generated sketches** are an alternative to HTML only with explicit permission (`pictures.md`, "Generated pictures"). Inspect the images, label them as sketches and use `"image": "a.png"` instead of `"file"`. Use the same single pick. If a build was requested, report where the implementation differs; don't add a second approval step.

**Capture the set together**: `shot.js .argus/roughs/a.html --page .argus/roughs/b.html --page .argus/roughs/c.html --widths 1440,390 --check --out .argus/roughs/previews`. Adjust for the actual files. Look at each PNG, fix any unreadable, blank or colliding rough and refresh changed captures in the same per-page folder. The chooser uses both current widths for instant previews, with live HTML on demand. Never share a partial set as complete.

## The choosing page

Put the ordered list in `.argus/roughs/directions.json` with `file` relative to it, not the project. For a phone-first app wrap it in `{ "surface": "app", "directions": [...] }`. Include every direction, in letter order:

```json
[{ "file": "a.html", "name": "Harbour Instruments", "kind": "minimal", "idea": "The sentence: what leads and why",
   "palette": ["#ground", "#ink", "#accent"], "type": "Display over Body",
   "remembered": "the four words a visitor would say", "risk": "the trade-off it makes, plainly", "tag": "" },
 { "file": "b.html", "name": "Shipping ledger" }, { "file": "c.html", "name": "Signal flags" }]
```

- **Your recommendation** (the `"pick"` tag), by looking: which fits the owner's taste and these visitors, which would be remembered, which can carry every section. When two are close, take the less familiar; say why in `run.md`.
- **Default looks**: a rough sharing three features with a whole default look nobody chose (`faults.md`) goes back to its idea.
- **Only when explicitly told to decide, skip questions or just build, or when unattended**: pick by the above, record why and skip the server and wait. A complete brief skips the interview, not a requested choice.
- **Connected choice**: run `node "<skill>/scripts/choose.js" .argus/roughs` as a background task with completion notification (Claude Code: Bash with `run_in_background: true`). Read its first output line. Share that exact local link and your recommendation, never open it for the owner. Set `Picked by: waiting` with the task id. Wait for that task or a chat reply; do not block it with a second question tool.
- Read the completed task's output. The command stops after one choice. Stop it if the owner answers in chat or requests a new set. After 15 minutes or an error, take the choice in chat; never guess.
- **Without local background tasks**: show the captures in chat and ask for a letter or mix. For a portable page: Copy `assets/compare.html` to `.argus/roughs/index.html` and insert the list between its `argus:directions` markers. Check with `shot.js .argus/roughs/index.html --full --widths 1440`. Standalone buttons only copy; the owner must paste or reply.
- **Interpret the result**: `Argus choice: B` selects B; `Argus choice: A+C` selects a mix. Map letters to the original list, state what the mix takes from each and update `Picked by:`. A pick never expands scope. For variants alone, record the choice and stop. Continue only if implementation was requested.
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
