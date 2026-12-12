# Mobile apps

Contents: the core, read every time (**The route** · **What the app is for** · **The screens** · **Directions** · **Light and dark** · **The bar for the main screen** · **Building screens**); then, under **Look up when the job needs it**: **The direction record** · **An HTML prototype** · **Native work** · **Pictures** · **Figures** · **Sheets**.

## The route

For a new mobile app with nothing to match (native, or an HTML prototype at phone size) and new screens in an existing app. An app is opened often, for seconds, by someone who already chose it, so most landing-page and desktop-tool guidance is wrong here.

- **Questions**: `ask.md`, with question 1 asked as "what does the user open the app to find out?"
- **Kit and directions**: `ideas.md` for the kit, the cut and the three kinds, as changed under "Directions"; `directions.md` for the deal (take the pairing's display face and the shape, not the dealt ground and hero), the choosing page and the pick.
- **Building and the loop**: this core, then the look-up sections the job needs; judge each round against the bar below.

**What does not apply**: headlines, the first-screen card, the section plan, page flow and page motion, the header rules. They make a landing page squeezed onto a phone.

## What the app is for

Write the one question the user opens the app to answer, in their words ("when is my coffee ready?"). Its answer (a time, a balance, a photograph of the thing to buy) is the largest thing on the main screen, in place of a headline. A second question is answered smaller and lower.

## The screens

Name the flow before drawing. Most apps have five parts: **the main screen**; **the thing looked at** (one item, place or account); **the main action** (ordering, booking, paying, usually a sheet over the detail); **the result** (what happened, when, what next); **what is mine** (orders, trips, history). List each screen with the one question it answers; cut a screen that answers none.

One or two real destinations: no tab bar. Three to five: a tab bar named in the user's words, not a stock set (Home, Explore, Profile). Drilling down pushes a screen with a clear way back; self-contained tasks (compose, edit, pick) open as a sheet with cancel and confirm. The system back gesture always works and never traps.

## Directions

- **Ground**: the system's, white or near-white in light, near-black in dark. Colour comes from one accent, the pictures, and at most one coloured surface per screen; a coloured ground on every screen only when the owner asks, as it tires when seen all day. Never the default system blue as the accent: it says nobody chose one.
- **How directions differ**: all neutral with one accent, in different hue families, and differing in at least three of: what the main screen leads with (built on one named kit item); layout (one large card, a list, a picture grid, a single figure); grouping; how much accent; type weight and scale.
- **Type**: body text, controls, lists and bars always use the platform's system font and named text styles, so the user's text size works. A direction may add one display face for large titles and figures only; at least one direction keeps the system font throughout.
- **Brand**: the mark once at the top of the main screen and once on the result screen; inner screens carry their own title.
- **Roughs**: each direction's main screen at phone size with real content, one quick look at 390. Write the list into the choosing page as `{ "surface": "app", "directions": [...] }`, which opens its phone setting, and stop until the owner picks. Recommend the one that answers the question fastest, looks like this business and no rival, and will hold across screens not yet drawn. Then record it and add its second screen, usually the detail.

## Light and dark

Design light first. Dark uses the same token roles on the system's dark ground: the accent lightened until it passes contrast, photographs unchanged. Fix what fails in its capture; it is not a second direction or a separate design. Phones switch appearance themselves, so this is the app exception to "one mode unless asked". If the owner says light only, set `color-scheme: light` and say so.

## The bar for the main screen

Capture the main screen at 390, light and dark, and answer each in writing:

1. Is the user's question answered in three seconds, without scrolling, by the largest thing on screen, and is that something real (a photograph, a real figure, the product), not labels?
2. Is the one main action, if any, in the lower half, pinned at the foot if it acts on the content?
3. Could only this business show it, not a rival's app unchanged?
4. Does it look like a phone app at a glance: status bar drawn, standard bars, 16pt margins, the system type scale and ground?
5. About 25 words outside lists, and no headline or sentence explaining a figure?

A "no" means rework: two rounds, then another direction once. Then build the detail, main action, result and what is mine in order, one quick look each.

## Building screens

Figures are iOS points (CSS pixels in a prototype); a native build takes them from the platform's own styles and components.

- **Type**: the platform's fixed scale. Hierarchy from weight and colour, never invented sizes, except the hero figure (a balance, a ready-by time) at about 44-64. Smallest text 11. `tabular-nums` on prices, times and balances.
- **Colour**: the accent marks what can be acted on and the current state, never inert text. Secondary text passes 4.5:1 on its actual ground, custom grounds included; the system's own 60% grey does not.
- **One colour-filled button per screen**, two at most, and a browsing screen may have none; others grey-filled, tinted or plain text. The content's action (order, book, pay) is a full-width button about 50 tall, pinned at the foot of the screen or sheet, a verb with the amount ("Pay £12.40").
- **Space**: 4, 8, 12, 16, 24, 32, 48; 4-8 inside a group, 12-24 between cards, 32-48 between sections; margins 16. Differing gaps do the grouping; one gap everywhere is a fault. Corners: a capsule, one small set of radii, or concentric (inner = outer minus padding). At most one soft shadow, only on what floats (tab bar, sheet).
- **Bars**: no top-bar strip at rest; each tab's first screen has a large title that collapses on scroll. The tab bar holds destinations, never an action or a disabled tab. Glass on the navigation layer only, never on cards.
- **Icons**: one family in one weight, never mixed or hand-drawn.
- **Words**: one line of secondary text per row; buttons and empty states use concrete verbs ("Order the usual"), not "Welcome back".
- **States**: empty (teaches the next step), loading (a spinner in the button with a changed label, or a skeleton), sold out (greyed, findable, says when it returns), failed payment (says what happened, keeps the basket), offline (keeps what was typed, offers a retry).
- **Feel**: every control has a pressed state (opacity .6 or scale .97, gone within 150ms). System-like motion, no bounce: pushed screens slide in, sheets slide up, all off under reduced motion. Feedback in place on iOS ("Added"). Links are rows or buttons, never underlined text. A 36-tall pill is fine with a 44 hit area.
- **Touch and typing**: targets 44pt / 48dp; whole rows tappable; every gesture has a visible alternative; minimal typing, one field per row with the right keyboard; the focused field and submit stay above the keyboard. Ask for a permission when it is needed.

## Look up when the job needs it

Open only the sections that match the job.

### The direction record

For a new app, after the pick, in `DESIGN.md`:

```
Question:  the one question the user opens the app to answer
Screens:   each screen and its question; the tab bar or none
Leads:     what the main screen leads with, and the kit item it is built on
Layout:    the main screen's layout and how content is grouped
Palette:   system ground, accent (named for its thing), any one coloured surface
Type:      system font, or the one display face and where it is used
Pictures:  the one-line decision; where photographs sit on each screen
Refuses:   two or three things it will not do
```

### An HTML prototype

The deliverable is the app itself at 390x844, in `index.html` unless the project dictates otherwise: no device frame, every screen reachable by tapping and by URL hash (`index.html#detail`), each showing a sensible sample when opened directly. Pin "today" in one constant and derive every weekday from it in code; every sum adds up. Say it is sample data once, at the foot of the main screen's scroll or on the account screen.

- **Type**: Large Title 34/41; Title 1 28/34; Title 2 22/28; Title 3 20/25; Headline 17/22 semibold; Body 17/22; Callout 16/21; Subheadline 15/20; Footnote 13/18; Caption 1 12/16; Caption 2 11/13. Stack `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif`.
- **Colour**: grouped ground `#F2F2F7` / dark `#000000`; cell `#FFFFFF` / `#1C1C1E`; raised `#FFFFFF` / `#2C2C2E`; fill `#E5E5EA` / `#2C2C2E`; separator `#D1D1D6` / `#3A3A3C`; secondary text `#6C6C70` / `#AEAEB2`.
- **Bars**: draw the status bar (time leading, signal, wifi and battery trailing, `aria-hidden`), never an empty band, and the home indicator (a round bar about 134 by 5, about 8 above the bottom). Insets `max(env(safe-area-inset-top), 47px)` and `max(env(safe-area-inset-bottom), 34px)`. The iOS tab bar floats as a capsule inset about 21 from the edges, never a full-width strip, translucent with an opaque fallback under `prefers-reduced-transparency`; single-word labels, filled icons.
- **Icons**: Phosphor, Lucide, Tabler or Ionicons (Material Symbols on Android), inlined as SVG. Never SF Symbols: Apple licenses them for apps on Apple platforms only.
- **Motion**: about 400-500ms on about `cubic-bezier(0.32, 0.72, 0, 1)`; pushed screens use View Transitions inside the one page.

Capture each screen by its hash as a URL (`file:///.../index.html#detail`; a bare path cannot carry a hash) with `node "<skill>/scripts/shot.js" <url> --widths 390,320 --height 844 --scheme light --app --check`, then once at 390 with `--scheme dark`. Reach a sheet or later state with `--tap "<selector>"` or `--tap "text=Pay £12.40"`. The final look, reviewer's captures and report are at 390, light and dark, never desktop widths. Without a browser, `lint.js --app` reads the source with the app rules. Use the main flow by hand once before the reviewer looks.

### Native work

Use named text styles and the system's colours, align content to the system's margins, and leave system parts (status bar, navigation bar, sheets, alerts, keyboard) standard. On tablets and foldables, use the width with two panes.

**Android** (native or prototype): `Roboto, system-ui, sans-serif` with the Material scale (Body 16/14/12sp); a 64dp navigation bar with a 56x32dp indicator pill, 3-5 destinations; feedback as a bottom message with undo; Material Symbols.

Build, run on a simulator or device, and capture at least light, dark, a large accessibility text size (look for clipped rows and stranded separators), and the screen after the main action.

| | iOS Simulator | Android emulator or device |
|---|---|---|
| Screenshot | `xcrun simctl io booted screenshot shot.png` | `adb exec-out screencap -p > shot.png` |
| Dark appearance | `xcrun simctl ui booted appearance dark` | `adb shell cmd uimode night yes` |
| Large text | `xcrun simctl ui booted content_size accessibility-large` | `adb shell settings put system font_scale 1.3` |

Relaunch after changing text size; let sheets and transitions finish before capturing; reset appearance and text size after.

### Pictures

Decide the kind of picture once (`pictures.md`). **If the subject is physical**, the picture is the product and is large: a full-width picture card on the main screen; the detail opens with the photograph edge to edge, at most about 55% of the screen tall, so name, price and action stay visible; browsing uses full-width cards or a two-column grid. Thumbnails only for what the user already chose (basket, history).

- **One set or none**: same light, angle and ground; one aspect ratio per list; the same item shows the same photograph everywhere. No empty or tinted tiles among photo cards; they read as missing. If no set covers every item, use the best photograph large and type-led rows.
- **Resolution is judged at 2x**: the long edge at least twice the slot's displayed width.
- **Never draw a fake map or a fake photograph.** Use a real map image with its attribution, or the address with an "Open in Maps" row.

### Figures

**Money, utility and tracking apps** take no decorative photographs: the figure is the picture, large, with its comparison. Format figures and sample data by `product.md`, "Numbers" and "Sample data".

### Sheets

A grabber when resizable; top corners about 20; a scrim about 25% black; everything behind `inert`; Cancel top leading, Done or Save top trailing; the main button pinned at the foot above the keyboard. A sheet follows a drag from its grabber, is dismissed by a flick as well as a long pull, rests at the detent its release speed points to, and resists past its top (`motion.md`, M40-M43).
