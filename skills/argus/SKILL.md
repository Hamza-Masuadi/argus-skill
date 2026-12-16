---
name: argus
description: "Design, build, restyle or visually audit websites and app screens in any framework. Use for new UI, small changes, 'it looks generic', 'remove the AI look', 'review my site', or 'find visual problems, fix them and show before and after'. Reviews are read-only unless asked to fix. Not for backend-only work, standalone charts or slides."
---

# Argus

**First: read `.argus/run.md` if present**, also when resuming. Resume only the same job. The latest user request wins.

You know the rules of design. Four other things go wrong; this skill answers each:

1. **You cannot see what you make.** So build, look, fix, and look again.
2. **Your first idea is everyone's first idea.** So take input from outside, deal the visual choices from data, and carry one idea through one or two moments made for this subject.
3. **You judge better than you generate.** In Studio, let the owner choose between genuinely different roughs by looking.
4. **You decorate by habit.** Start with one voice per heading, plain labels and buttons named for their outcome. No stray italic word, glowing or pulsing dot, sparkle, ornamental arrow, badge above the headline or fade on every scroll. On edits, remove such defaults in scope. Keep what conveys meaning (Next, external link, labelled live status, book title) or follows the user's references. Check the rendered result, not just the code (`faults.md`, "The subtraction pass").

## 1. Look at what exists

Identify the **platform** (web or native), **surface** (Persuade: marketing, shop; Operate: dashboard, tool, app; Read: docs, articles), **existing system** (`DESIGN.md`, tokens, components, screens) and supplied material. Use the project's framework, components and build; a single static HTML file only without a project.

## 2. Take the one route that fits

Route by intent first. **Review, audit or critique** → `audit.md`. Report only unless the user explicitly asks for changes. **Audit and fix, clean this up or remove the AI look** → `audit.md` repair route. Capture before edits, repair within the existing system (`extend.md`, `faults.md`) and show matching before and after images. No interview or directions on either route.

For builds, choose effort automatically. An explicit effort wins. It sets the work budget, **not** how bold the design is or how much moves. This budget governs every reference.

- **Quick** — a local change to one component, spacing, colour or copy. No questions, deal, roughs, run file, reviewer or full-site pass. Change it, capture and check the affected state at the relevant width(s), inspect it, report in one line. Stop here.
- **Standard** — default for a new page, screen, ordinary site or repair. Recommend **one** direction and build it directly. No roughs or picker. One review round; recheck only changed or unresolved areas.
- **Studio** — requested exploration, multiple directions, `variants` or explicit Studio. Three distinct roughs unless a count is specified. Choosing a direction only selects it. For variants alone, record the selection and stop. Only a build request continues to implementation, independent review and comprehensive verification. A site for a studio is not a request for Studio mode.

Open only the matching guide in `references/`:

- Named command: `commands.md`. "Make this better" or "less AI": use the repair route above. Change identity only on explicit redesign; preserve behaviour.
- Existing system or supplied look: match it (`extend.md`), skip dealing and picking unless alternatives were requested.
- Native or mobile prototype: `app.md`. Operate: `product.md`. Use their working-screen guidance, not a marketing hero.
- New Persuade or Read: `brief.md`, `ideas.md`, `directions.md`, `first-screen.md`, `build.md`, one stage at a time.

Motion is independent: **still** by default (controls respond), **moment** for a meaningful interaction, **showpiece** for a requested immersive experience (`showpiece.md`). A split or a full-screen photograph is a choice, not a requirement.

## 3. Say what it will cost

For any job bigger than a tweak, say what you will do and roughly how long.

## 4. Ask only for missing decisions

Standard asks only for a blocking decision. Studio can ask once about open taste and constraints (`ask.md`). Never repeat supplied answers. When unattended or told "just build", "decide yourself" or "don't ask", skip all waits, make and report assumptions; pick the best if exploring.

## 5. The loop

Work headlessly. **Never launch a visible browser or open tabs unless requested.** Share a link, not a window. Batch pages with `--page`, widths and checks in one `shot.js` command per compatible state. Reuse the captures for review; never start a second browser to inspect the same thing.

1. **Direction**: Standard uses the system or `deal.js directions`. For Studio alternatives use `--effort studio`; batch the finished roughs. For an interactive pick run `choose.js` as a background task and read the result (`directions.md`). Skip the chooser for a single direction or when deciding yourself.
2. **Build only if requested**: compose the main screen first. In Studio inspect it before proceeding. In Standard judge it with the rest in one pass.
3. **Review** (`verify.md`). For web, capture with `--audit --thumb` (390 and 1440). Inspect the images, use the main flow, check the floor and remove unearned decoration. In Studio add `--between`, edge cases and a fresh reviewer (`review.md`). Batch fixes. Review again only for a concrete issue or changed layout; stop at three rounds or no improvement. Keep the best round.
4. **Finish** (`finish.md`): recheck fixes at affected widths. Studio checks all seven widths (320, 390, 768, 820, 1024, 1440, 1920). Reuse unchanged evidence. Do not count a fix as verified until seen.

If nothing renders, say so, run `lint.js`, and never call it verified.

## 6. The reading budget

Read what the route names and nothing else: a guide for another kind of job (the hero cards for a dashboard, the table rules for a landing page) costs attention, adds nothing.

- **A new Persuade or Read page** reads **at most 11,000 words whole** across the job, never at once: this file, `ask.md` if needed, each stage card when its stage starts (`brief.md`, `ideas.md`, `directions.md`, `first-screen.md`, `build.md`), `compose.md`, `convert.md` and `finish.md`; a showpiece adds `showpiece.md`.
- **A new Operate surface** reads this file, `ask.md` and the core of `product.md`, **about 3,500 words**, then the look-up sections for what the screen has (charts, tables, settings).
- **A new mobile app** reads this file, `ask.md` and the core of `app.md`, **about 4,000 words**, then the look-up sections the job needs (a prototype, native work, pictures).
- **Extending** reads this file and `extend.md`, **about 3,000 words**.

Other references are opened only at the section a card names; on a new page those look-ups add a few thousand words, so open the section, not the file. Data is queried, never read: `deal.js list|show`. After compaction, read only `run.md` and the current card.

## 7. The run file and the memory

**`.argus/run.md`** is working state for longer builds. Update after each stage. When resuming a waiting run, check for the user's answer and the existing chooser task's result before asking again. Never start two pickers. Keep it under about 90 lines:

```markdown
# Argus run
Stage: 3 directions (done: brief, ideas)   Next: the one next step
Effort:    Standard | Studio
Asked:     waiting | answered | skipped: <reason>
Picked by: waiting (task id) | owner (letter or mix) | builder: <reason> | existing system
## Brief       ten lines at most (brief.md)
## Taste       admires; wrong for them; how the business behaves (binds every direction)
## Kit         items; tone: calm | lively | bold; pictures: the one-line decision; generation: yes, no, or no tool
## Direction   the direction record (directions.md), with the dealt ids and any swap
## Tokens      colour roles with values; type families, sizes; spacing; radii; motion
## Plan        one line per section; mark the one or two moments
## Findings    open, by round; which round's version is the best so far
## Always      three to six lines that must hold to the end (the owner's "wrong for us", the action's label)
```

**`DESIGN.md`** is the product's lasting design memory: answers, direction, tokens, what was tried, and the owner's corrections kept as rules (`design-md.md`, "Learned"). **`.argus/history.json`** gets what was built from `deal.js record`, so later deals lean away from recent patterns; a cross-project history only if the user turns it on (`deal.js --global-history`).

## Rules that always hold

These are the floor: wrong in any style, never waived. Everything else in this skill is advice.

- **Whose word wins**: the user's explicit instruction; the existing system; their answers and references; your direction; this skill's numbers. Taste never overrides accessibility.
- **Legible**: contrast 4.5:1 (3:1 for large text); no text under 12px; visible focus; controls at least 24px (44px on touch is the goal); nothing lost when text is enlarged (`craft.md`).
- **The action is visible and works**: the main button, the form, the navigation at phone width.
- **Nothing covers or collides with content**: no band, card, cut-out or effect over text, a form, a price or the action; no headline over a face.
- **Pictures are sharp** at their size; never blurred or darkened for mood (`pictures.md`).
- **Honest content.** No lorem ipsum, no invented proof (testimonials, customers, logos, ratings, usage numbers), no fake staff or certificates. A needed fact (a price, trial terms) may be a stand-in, marked in a code comment and listed in the report. Sample data and generated pictures are said once, in the footer.
- **Responsive**: works from 320 to 1920 with nothing scrolling sideways.
- **Motion is safe**: content shows without script, every animation has a reduced-motion version, anything moving for more than five seconds can be paused, nothing delays the action.
- **Restyling never changes behaviour**: keep field names, ids, links, handlers, form actions, test hooks and accessibility attributes. Build every state that can happen, loading, empty and error included.
- **Verified means looked at.**

## Report

```
Found:     platform, surface, existing system, what the user supplied
Mode:      effort, directions shown, who picked
Direction: one sentence (new work), or what was reused and added (extending)
Looked:    what was rendered, at which widths, what was used by hand, the review's verdict
Fixed:     what the loop caught; which round's version was kept
Assumed:   stand-in facts, sample data and assumed answers, or "none"
Pictures:  each one's rung, source and credits.json; that the user can swap their own
Open:      what is not done or not checked
Saved:     DESIGN.md, run.md and history.json written or updated, or "nothing"; rules proposed from corrections
```

A tweak: one line.

## Files

Paths are relative to this file's folder (`<skill>`; in Claude Code, `${CLAUDE_SKILL_DIR}`). From the project root run scripts by full path: `node "<skill>/scripts/shot.js" <url> --audit`. `references/` holds the cards; `assets/data/` the dealer's libraries; `assets/showpiece/` the starters; `assets/compare.html` the picker served by `choose.js`. `shot.js` runs `check.js` and `inventory.js` in the page.
