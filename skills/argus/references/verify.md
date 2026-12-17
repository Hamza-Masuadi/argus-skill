# Verify: how to look

Contents: **A round** · **Capture** · **Motion capture** · **Look** · **The checker** · **The other scripts** · **Limits**.

Code that reads correctly still renders with clipped text, a collapsed column or a dead form; looking catches it. Use what the session already has; never install global tooling just to verify.

## A round

Use the effort budget in `SKILL.md`, section 5. For a standalone review or repair, follow `audit.md`.

1. **Quick**: `shot.js <url> --widths <affected> --check`, with the steps needed to reach the changed state. Inspect the PNG and the result. Stop.
2. **Standard**: `shot.js <url> --audit --thumb --out <folder>` saves first screens, full pages and measured findings (`audit.json`) at 390 and 1440. Inspect, use the main flow, try the realistic extremes that could break the layout, and list findings before any fixes. One review by default.
3. **Studio**: add `--between` for 768, 820 and 1024, test edge cases and give the same captures to a fresh reviewer (`review.md`). Save each round under `.argus/rounds/<n>/`. No reviewer opens a separate browser.
4. Combine findings from the screenshots, checker, any reviewer and content pass (`build.md`). Fix confirmed issues in scope together. Recheck changes, not unchanged work. Studio's last check covers all seven widths; reuse current evidence.

**Keep the best version**: if a round looks worse, revert only your own regressions. Do not overwrite intervening user changes.

## Capture

Use one capture method for a given state. Reuse an existing isolated headless session or run `shot.js`. No `open`, `start`, `xdg-open`, visible windows, auto-opening dev servers or extra browser tabs unless the user requests a preview. If a preview is requested, reuse one tab. Never attach to someone's personal browser profile.

**Batch compatible work.** `node "<skill>/scripts/shot.js" <url-or-file> --page <next> --audit --inventory --out <folder>` uses one headless browser, isolated pages and a separate subfolder per page. Add more `--page` flags as needed. Don't run `check` or `inventory` separately when the same run can do both. Flags and interaction steps apply to every target and width; separate incompatible states. Never replay a transaction on a live site.

Capture after web fonts have loaded (`document.fonts.ready`). Inspect each state you claim to have checked, including menu, hover, focus, error and success states where relevant.

| You have | Do |
|---|---|
| A project with a dev server | Point the capture at its URL: `shot.js http://localhost:5173/pricing --check`. With a build step, also capture the production build once before the end (serve the built folder, for example `npx vite preview` or any static server on `dist/`); build settings change what ships |
| An existing headless session (Playwright, Puppeteer, `agent-browser`) | Reuse it for interactions, captures and evaluating the bundled `check.js`. Do not repeat the same work in `shot.js` |
| Node 22+ and a Chrome-family browser | `node "<skill>/scripts/shot.js" <url-or-file> --full --check`, then read the PNGs it lists. `--help` lists the options |
| An app prototype or native app | As `app.md` says |
| Nothing that renders | `node "<skill>/scripts/lint.js" <file-or-folder>`; report the work as not rendered |

`shot.js` prefers an installed Chrome Headless Shell, then a Chrome-family browser in headless mode. Browser reuse is within a command only; another invocation starts a fresh browser. Include interaction steps in the capture rather than launching a separate tool to repeat them. Report checks you cannot perform. Captures go to `shots/<page>/` by default. Pick distinct `--out` folders for rounds and states. Useful options:

- `--full` scrolls through first, so scroll-revealed content and lazy images are there, then captures the whole page as slices and one joined PNG, scroll-driven reveals shown finished. A pinned scene shows at its start, often as a blank band; the output lists where each is, for `--scenes`.
- `--hover <target>` and `--tap <target>` (a CSS selector or `text=Label`, repeatable) move onto or press a target first; `--type "text=Email=ana@example.com"` fills a field, so `--type ... --tap "text=Book my service"` submits a form and captures the result.
- `--frames N --every MS` captures a sequence for arrivals and loops (`--wait` delays the first frame); `--scroll-frames N` captures down the page; `--reduced-motion` and `--scheme light|dark` emulate the visitor's settings; `--height N` sets the viewport height.
- `--thumb` also writes the first screen 240px wide (`thumb-<width>.png`, at 1024 and wider): the squint test in `review.md`.
- The page's own errors (uncaught exceptions, `console.error`, resources that failed to load) are listed after the captures; with `--check` they count as P1.
- Exit code 4: P0 or P1 findings; the evidence was collected. Exit 2: capture failed or was incomplete. Exit 3: unavailable browser or runtime. Check the reason, use another available headless path or lint; don't loop launches.

**The choosing page**: follow `directions.md`. Check the previews, not the owner's selection buttons. A test click on a live chooser would commit a choice.

A blank or half-arrived capture from a browser pane is not yet a finding: a hidden pane can stall frames and observers. Re-take it with `shot.js --full`; only what is still blank there is a finding, about the page's fallback (content must show without a frame or an observer firing).

**Where motion exists**, inspect it in motion (`--frames`, `--hover`), without script and under reduced motion. `--interrupt <target>` presses a reversible toggle twice, the second time halfway through. It reports a jump, an ignored or queued press and a first answer slower than 100ms. Repeat the flag within one command. A tab is not a toggle: switch back to the previous tab to test it.

**Worst-case data.** Anything that shows names, lists, counts or user content is captured once more with the realistic worst case, entered where the sample data enters (the fixture, the props, the mock), never by editing the markup: a long double-barrelled name, a long work email, a one-letter name, an optional field missing, a count of 0, 1 and 1,284, an empty list, a label twice as long in translation, a non-Latin name. Every value plausible, or the real limit from the schema. Report what broke (overflow, "1 members", an orphaned separator, a lost avatar) with a fix for each; truncate or wrap is a design decision, so propose it.

## Motion capture

For a page with a pinned scene, an arrival or a page transition. Each sequence is written as frames and one labelled contact sheet (`<prefix>-sheet.png`); **read every sheet** before trusting a flag. Pages register what moves on `window.__argus` (`{ timelines, scenes, lenis }`), as the showpiece starters do.

- `--scenes`: every scroll scene (registered, else pinned or scrubbed, else sticky stages and CSS `animation-timeline` animations) at `--points` positions (default 9).
- `--timeline <name>`: a registered timeline seeked from 0 to 1. Repeatable.
- `--arrival`: the load, sampled every 250 ms for 3 s (`--every`, `--ms`). With fewer than three samples the tool retries with timed captures after navigation. Those may miss early motion; check the contact sheet.
- `--transition <link>`: press a link (selector or `text=Label`) and record the page change; cross-document view transitions need http(s).
- `--motion-metrics`: compares consecutive frames and flags dead, pop, flash, not-settled and blank-canvas steps (`motion-metrics.json`). Advisory.
- `--perf-scroll`: real wheel scroll at 4x CPU slowdown; reports long frames (aim under 5% over 20 ms), main-thread blocking over 50 ms and layout shift (aim under 0.05).
- `--fallbacks`: screen by screen with reduced motion, script off and WebGL off at each width, and touch at 390. A flat-colour screen is reported: content hidden by a start state.

The browser allows software WebGL; if WebGL is still missing, a note says so and a blank canvas is not yet a finding. `ARGUS_BROWSER` picks the browser; a bad path gives one clear line.

## Look

1. **Describe before you judge.** Write two or three plain sentences about what is on screen, as a stranger would, before re-reading the code; knowing the intent makes you see it whether or not it is there.
2. **Read the checker findings** from the capture.
3. **Use the interface**: the primary action; forms empty, wrong and valid in a safe fixture; Tab until the focus ring shows; at phone width, navigation and the main action. A click that lands on a stray layer is a finding, not a retry. Read the page errors.
4. **Compare** with what it must match: an existing screen when extending, the direction for new work, the other pages in the same job.
5. **Go through `faults.md`** for the sections that apply.

## The checker

`check.js` runs inside a rendered page; `shot.js --check` and `--audit` run it at each width. `node "<skill>/scripts/rules.js"` lists the rules with their tiers: 98 checker rules and 32 source rules, 130 in all, 33 of them floor rules.

- **Floor rules** (every P0 and P1, and text under 12px) are never waived, in any style: contrast, sideways overflow, collapsed columns, covered content, text running into text or a drawn line (`text-collision`), a canvas over a picture showing nothing (`blank-canvas`), clipped text, missing names and labels, missing alt, blocked zoom, a form that opens an email client, motion with no reduced-motion rule, endless motion or video with no pause. Fix them, or show the finding is a false alarm.
- **Advisory rules** (P2, P3 and tells) are prompts to look: fix what is cheap and wrong; keep what was chosen, with its reason in the report. The flow and composure prompts (`blank-band`, `repeated-layout`, `lopsided-section`, `narrow-content`, `hero-crowded`, `hero-wordy`) are settled by looking; each message says when it is fine.
- On Operate surfaces the first-screen rules are skipped. Text inside a mock-up marked `data-mock` or `role="img"` is left out of the type counts. A finding the user asked for is not a defect.
- It cannot measure contrast for text over a gradient or image, or under `mix-blend-mode` (it counts those in its notes; check them by eye), and checks focus on the first 40 controls only. It cannot see text over a photograph, labels inside drawn charts, script-driven motion, whether a form completes, keyboard order, or taste. A clean result means only that the measurable basics hold.

## The other scripts

- **`lint.js <file-or-folder>`** scans source when nothing can render: tiny text, forms that go to an email client, removed focus outlines, animation with no reduced-motion rule, `transition: all`, blocked zoom, images with no alt or size, clickable `div`s, placeholder text and unlabelled fields. It cannot see layout. `--app` reads an app prototype.
- **`shot.js <url> --inventory --no-shots`** measures the design system a page actually uses; `--against <existing-url>` lists what a new page uses that an existing one does not (`extend.md`).
- **`photos.js`** finds, delivers and credits pictures (`pictures.md`). **`deal.js`** deals directions (`directions.md`).

## Limits

- Never hide a defect by deleting content, shrinking text to fit or dropping a state. Removing redundant decoration is different; check the meaning and interaction survive.
- Say exactly what was looked at. "Rendered at 390, 1440 and 1920, form submitted, dark mode not checked" is a report; "Verified" alone is not.
