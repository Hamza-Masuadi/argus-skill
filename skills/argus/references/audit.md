# Visual audit

Start here for a visual review of an existing screen, flow or site. Skip the design interview, dealer, roughs and design memory. The CLI collects evidence. The agent looks, judges and, only when asked, edits.

## 1. Define the scope

- **Audit, review, critique, find problems**: report only. No source, settings, `DESIGN.md`, history or run-file edits. Keep captures in a fresh temporary folder or the requested evidence folder.
- **Audit and fix, clean this up, remove the AI look**: capture first, then repair only the requested areas in the existing system. Preserve content, interactions and tests. A visual repair is not permission to rebrand.
- For a single component, reproduce its state. For a whole site, list the in-scope routes from the project router, sitemap and navigation. Include the main journey and distinct templates. Use representative records for repeated dynamic routes; list what that leaves out. Do not follow external links or submit live transactions. Prefer local fixtures with safe data.

## 2. Capture before changing anything

Use a new evidence root per job; never overwrite the baseline. One headless command per compatible group, with explicit targets, not a crawler:

```sh
node "<skill>/scripts/shot.js" <home-url> --page <pricing-url> --page <contact-url> --audit --out <root>/before
```

Equivalent: `npx argus-skill audit <home-url> --page <pricing-url> --page <contact-url> --out <root>/before`. Drop `--page` for a single screen. The command saves each page's first screen, full page and `audit.json` at 390 and 1440. `--between` adds first screens and checks at 768, 820 and 1024. Use `--widths` for specific breakpoints, `--app` for an HTML app prototype. For native apps take matched device captures (`app.md`); do not claim browser measurements.

Use a separate subfolder per distinct state, such as `before/menu` with `--widths 390 --tap "text=Menu"`. Flags apply to every page in a batch. Keep the exact route order, state, viewport, theme, motion preference and fixture data for replay. Exit 4 means findings, not a failed capture. A missing capture, incomplete page or script error is not a pass. Without rendering, use `lint.js`, label the report source-only and don't claim a visual comparison.

## 3. Inspect and rank

Read the screenshots and JSON together (`verify.md`). Check keyboard order and focus, 200% text, reduced motion, touch targets and key loading, empty and error states where possible. Inspect the main action at phone width. Apply `faults.md`, "The subtraction pass". A detector is a prompt to inspect, not proof of intent.

Group repeated findings by root cause. Lead with broken flows and exclusions, then readability and responsive layout, then visual consistency and unearned decoration. For each: **severity · page and state · width · visible evidence · impact · smallest fix**. Separate measured defects from judgement. For a scored audit, rate accessibility, responsiveness, consistency, states and clarity 0–4 with evidence (0 broken, 2 usable with issues, 4 no issue found); mark gaps **not inspected**. For a review, use `review.md`'s shorter format. Stop here unless changes were requested.

## 4. Repair and prove

Fix shared causes once where in scope. Keep useful cues; never hide an element or remove a feature to silence a finding. Run relevant project checks. Replay the **same** capture commands, replacing `--out <root>/before` with `--before <root>/before --out <root>/after`. This saves `pair-<width>.png` for each matched viewport (before left, after right). Keep the same subfolders for distinct states. If pairing fails, check the route and settings; do not overwrite the baseline. For issues below the fold, show the matching full-page regions too.

Inspect each pair and recheck for regressions. Show **Before / After** images for important changes. Name the route, width and state; give the measured change where available, such as “overflow 32px → 0 at 390px”. A lower total alone proves nothing. List unresolved findings, missing evidence, untested routes and the evidence location. Never substitute a mock-up or a different state for either side.
