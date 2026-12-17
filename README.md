# Argus

**The design skill that looks at its own work.**

Argus gives coding agents a way to check the interface they build. It renders the page at phone and desktop widths, measures things like contrast and overflow, then asks the agent to inspect the screenshots. Use it to build a new screen or [audit an existing site](#visual-audit) without redesigning it.

Try five of its checks in your browser at [argus-skill.com](https://argus-skill.com).

## Install

Choose one method. The tools need **Node.js 22+** and, for visual checks, a Chrome-family browser or Chrome Headless Shell. No runtime dependencies or browser downloads.

**Claude Code** — run these two commands in Claude Code:

```text
/plugin marketplace add Hamza-Masuadi/argus-skill
/plugin install argus@argus-skill
```

**Cursor, Codex and [other agents](#other-agents)** — from your project folder, install the current GitHub version:

```bash
npx github:Hamza-Masuadi/argus-skill#main install
```

Argus detects existing tool folders. Use `--tools=cursor` or `--tools=codex` to choose one, or `--dry-run` to preview the destinations. To replace a previous project install, run `update` instead of `install`. Save any edits to the installed copy first.

Start a new agent session and try:

> Check my pricing page on mobile and desktop. Show me the three most important problems. Don't change the code.

> Build a landing page for my bakery in Leith. Customers order sourdough for collection. Use the photos in the project.

The [npm release](https://www.npmjs.com/package/argus-skill) is also available with `npx argus-skill@latest install`. The commands on this page describe 0.6.1; use the GitHub version if npm is behind.

## What a screenshot caught

The first draft of Saltline showed a “Price a paddle” button but no trip name. The agent spotted the missing headline in the 390px and 1440px screenshots and restored it. Here’s the same phone screen before and after review.

![Saltline at 390px: the first render on the left has no headline. After review, “Sea kayaking at sunset” appears above the introduction.](docs/examples/saltline-review.png)

<!-- EXAMPLES -->
## Examples

Three fictional projects built with Argus. Each pair shows the same working page at 1440px and 390px.

**Night Heron — record shop.** The sleeve, vinyl grooves and title are drawn in SVG and CSS. On a phone, the title fits on one line beneath the record.

![Night Heron record shop on desktop and phone, with an illustrated heron sleeve and a black vinyl record](docs/examples/night-heron.jpg)

**Clockwise — café rota.** The weekly grid becomes a daily agenda on a phone. Approving a cover request recalculates wages for the week.

![Clockwise showing the same café shifts in a weekly desktop grid and a daily phone agenda](docs/examples/clockwise.jpg)

**Apsis — photo essay.** Browse four views of Saturn from Cassini and open each photograph in its original orientation. [Cover photograph](https://science.nasa.gov/photojournal/so-far-from-home/) and gallery images courtesy of NASA/JPL-Caltech/Space Science Institute.

![Cassini’s Saturn with a gallery of mission photographs on desktop and phone](docs/examples/apsis.jpg)

<details>
<summary>Six more examples: studio, freight, kayaking, vineyard, hotel and bakery</summary>

<table>
<tr><td width="50%"><img src="docs/examples/studio.jpg" alt="First screen of the studio example"><br><sub>A motion and brand studio (showpiece level): an animator's easing curve carries six projects as keyframes.</sub></td><td width="50%"><img src="docs/examples/freight.jpg" alt="First screen of the freight example"><br><sub>Freight software: a drawn sea chart, with the one arrival date the product promises pinned on it.</sub></td></tr>
<tr><td width="50%"><img src="docs/examples/kayak.jpg" alt="First screen of the kayak example"><br><sub>Guided sea kayaking: one serif headline, the deposit terms beside the button, the paddlers' photograph full width below.</sub></td><td width="50%"><img src="docs/examples/vineyard.jpg" alt="First screen of the vineyard example"><br><sub>A vineyard: a full-bleed photograph of the rows, each block labelled with its grape and year.</sub></td></tr>
<tr><td width="50%"><img src="docs/examples/hotel.jpg" alt="First screen of the hotel example"><br><sub>A nine-room harbour hotel: the view from the rooms, with the words on the calm water.</sub></td><td width="50%"><img src="docs/examples/bakery.jpg" alt="First screen of the bakery example"><br><sub>A sourdough bakery: the baker at the oven in an arched frame beside the order-for-tomorrow action.</sub></td></tr>
</table>

</details>

## Visual audit

> Audit my site on mobile and desktop. Find visual problems, fix them, and show me before and after.

Ask for just an audit to get a ranked report without edits. Ask for fixes too and the agent captures the affected routes and states **before** editing, repairs them in the existing design system and checks them again at the same sizes. It shows the matched images and says what it couldn't inspect.

In this sample at 390px, the date wasn't a live status, the arrow added no information and a single italic word broke the heading's rhythm. The button also grew from 42px to 44px tall.

![Workshop audit: the same page before on the left and after on the right, with a plain date, consistent heading and simpler button](docs/examples/audit-before-after.png)

To collect the evidence yourself with a running local site:

```bash
npx github:Hamza-Masuadi/argus-skill#main audit http://localhost:5173 --page http://localhost:5173/pricing --out shots/before
```

This saves screenshots, full pages and measured findings in `audit.json` for each supplied page at 390 and 1440px, using one headless browser. After repairs, repeat with `--before shots/before --out shots/after`. Each `pair-<width>.png` shows the same viewport before (left) and after (right). Exit 4 means the checker found P0 or P1 problems. The CLI doesn't crawl the site, edit it or judge the screenshots for you.

## How a build runs

Argus chooses the effort from the task. You can also ask for a mode by name.

- **Quick** for a small change. No interview or variants. It makes the change, checks the affected state and reports in one line.
- **Standard** for a new page or screen. One recommendation, built directly in the project's stack. It only asks about decisions it cannot infer. One review round, with follow-up checks for problems or changes.
- **Studio** for creative exploration. Three directions by default, or the number you request. It checks the roughs together and lets you choose or mix. If you only asked for options, it records your choice and stops. If you also requested a build, it implements your pick, uses a fresh reviewer where available and checks the result at seven widths. “Just build” or an unattended run skips the waits.

In Studio the agent shares one local link. **Choose this** returns the selection to the waiting command, which prints `Argus choice: B` (or `A+C` for a mix) and exits. The agent reads that result. The link lasts 15 minutes and works on the machine running Argus. A standalone HTML copy isn't connected: **Copy choice** gives you text to paste in chat.

Effort doesn't dictate a look. Split layouts and full-screen photographs are options, not rules. Controls give feedback; page motion is optional. Argus looks for decorative arrows, glowing dots and isolated italic words in headings, but keeps meaningful navigation, status and typography. It works from existing screens and `DESIGN.md` when present.

## Commands

`variants` (directions on one choosing page), `polish` (the final pass), `audit` (read-only unless you ask for repairs), `typeset`, `colorize`, `animate`, `simplify`.

## Tools

The agent runs these itself. You can also run `npx github:Hamza-Masuadi/argus-skill#main <tool>` or, from a clone, `node bin/argus.js <tool>`. The compiled tools ship with the skill; no build step is needed to use them.

| Tool | What it does |
|---|---|
| `audit <url-or-file>` | Captures and checks the supplied pages. `--page <next>` batches pages; `--out <folder>` keeps evidence for a run. Equivalent to `shot <url-or-file> --audit` |
| `check <url-or-file>` | Runs 98 checks in a real browser at each width: contrast, overflow, covered content, target sizes, labels, page length, crowded first screens and more. Works on a dev server URL or a built file |
| `shot <url-or-file>` | Screenshots at 320, 390, 1440 and 1920, plus first screens at 768, 820 and 1024, once the page settles, into `shots/<page>/`; `--full`, `--hover`, `--tap`, `--type`, `--interrupt`, `--thumb`, `--frames`, `--scroll-frames`, `--reduced-motion`, `--scheme`. Motion capture as labelled contact sheets: `--scenes`, `--timeline`, `--arrival`, `--transition`, with `--motion-metrics`, `--perf-scroll` (4x CPU slowdown) and `--fallbacks` |
| `inventory <url>` | Measures the design system a page really uses; `--against <url>` lists what a new screen adds |
| `lint <file-or-folder>` | Scans source with 32 rules when nothing can be rendered |
| `rules` | Lists all 130 rules, with severity, tier and source: 33 floor rules that are never waived, the rest prompts to look |
| `deal directions` | One recommendation by default, three with `--effort studio`. `--n` overrides the count. `--motion still\|moment\|showpiece` is separate, still by default; `deal list`, `deal show`, `deal record` |
| `choose [folder]` | Serves the [direction picker](skills/argus/references/directions.md) for a single choice. Reads `directions.json` and finished roughs from `.argus/roughs` by default. Prints a link without launching a window |
| `photos "<words>"` | Finds free-licence photographs (Openverse, Wikimedia Commons) and writes `credits.json`; `photos add` and `series` fetch photo pages you picked on Unsplash (Pexels needs `PEXELS_API_KEY`); `sheet`, `sharp`, `palette`, `grade`, `deliver`, `cutout`; `video`, `poster`, `loop` for an optional muted loop |

Effects are chosen from a knowledge base, `skills/argus/references/effects.md`: about seventy effects by name, each with what it is for and where it goes wrong. In a React project the agent installs the real component from a known open library and restyles it; elsewhere it builds the technique directly. The showpiece starters, `skills/argus/assets/showpiece/index.html`, are nine working pages (smooth scroll with a pinned scene, split headline, preloader, page transition, WebGL pictures, shader ground, horizontal gallery, kinetic type, a toy).

## Requirements

- Node 22 or later. No runtime dependencies.
- For `shot`, `audit`, `check`, `inventory` and parts of `photos`: an installed Chrome-family browser. `ARGUS_BROWSER` selects an executable. Otherwise Argus prefers an existing windowless Chrome Headless Shell (Playwright cache or PATH), then runs Chrome, Chromium, Edge or Brave headless. Nothing is downloaded. Combine `--page`, `--check`, `--inventory` and widths in one `shot` invocation to avoid repeated launches. Separate invocations use fresh processes and throwaway profiles.
- Optional: ffmpeg for `photos loop`; rembg for better `photos cutout`.

## What it touches

- **Local previews.** `choose` listens on `127.0.0.1` for one pick and stops after a choice or 15 minutes. It serves the chooser, declared previews and local assets. It doesn't call the Claude API.
- **Browser.** `shot`, `audit`, `check` and `inventory` load the pages you specify and their resources. Browser actions such as `--tap` send real inputs. Use local fixtures for forms and transactions. Temporary browser profiles are removed afterwards.
- **Media.** `photos` searches Openverse and Wikimedia Commons. `add` and `series` read the Unsplash or Pexels pages you supply. Pexels and Pixabay API searches require their respective keys; museum and NASA archives are opt-in via `--source`. Video searches use Mixkit and Commons. Files download from the providers' media hosts. Some showpiece starters load GSAP 3.15.1 from jsDelivr; Lenis and OGL ship with their licences.
- **Files.** Build notes go in `.argus/` and `DESIGN.md`. Screenshots and reports go in `shots/` or your `--out` folder. Photographs and `credits.json` go to the destination you choose. Review screenshots and reports for private information before sharing. Global installation and cross-project history are optional.
- **No telemetry, update checks or hooks.** The installer itself, `deal`, `lint` and `rules` work offline once downloaded.

## Other agents

The installer supports Claude Code, Cursor, Codex and other tools that read `.agents/skills`, Gemini CLI, GitHub Copilot, Kiro, OpenCode, Grok and Devin / Windsurf. Run `list` to see the folders, or pass `--tools=cursor,codex`, `--all` or `--global` to `install`. Without a separate reviewer, the agent reviews the captures in the same session.

## Contributing

Found a page Argus got wrong? [Open an issue](https://github.com/Hamza-Masuadi/argus-skill/issues/new) with the prompt, browser, viewport and a redacted screenshot. The [contribution guide](CONTRIBUTING.md) covers development and testing. The [evaluation briefs](evals/) let you compare builds with the same inputs.

## Credits

Named after Argus Panoptes, the hundred-eyed watchman of Greek myth. Written from scratch, drawing on established design research (Laws of UX, Nielsen Norman Group, WCAG 2.2, the Apple and Material guidelines) and on lessons from studying other design skills.

Created by Hamza Masuadi (Hamzawee), co-authored with Claude (Anthropic). See the [changelog](CHANGELOG.md) for what changed.

## Licence

MIT. See [LICENSE](LICENSE).
