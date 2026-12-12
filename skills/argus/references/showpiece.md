# Showpiece: choreographed motion, sized to the site

This file owns the motion level, the choreography and its libraries; `motion.md` and `craft.md` hold unchanged. Starters are in `assets/showpiece/` (gallery: `index.html`), each registering what it moves on `window.__argus` for `shot.js`.

## Pick the level

The owner chooses it (`ask.md`, question 4), recorded in `.argus/run.md`; recommend moment, or showpiece for the site types below. When unsure, moment.

- **Still** (only when the owner asked for no motion): control states only; `data-argus-motion="still"` on `<html>`.
- **Moment** (every business, service, SaaS, booking, clinic, shop and public-service page, and any page not named below). The baseline of `motion.md`, M0, moving all the way down, quietly: smooth scroll (the Lenis starter; native on touch) and **one** choreographed moment made for the subject (a pinned scene, a drawing that completes, or a treatment of the pictures). No preloader, transition overlay, custom cursor or toy: these visitors came to do something.
- **Showpiece** (portfolio, studio, launch, fashion, culture, product reveal, or an owner asking for an award-style or immersive site). Smooth scroll, one to three pinned scenes, split-text reveals, a preloader only for something real (section 4), page transitions, at most one WebGL layer and one toy, and designed edges (menu, footer finale, 404). These visitors came to browse.

## Temperament

The level says how much moves; the temperament says how fast, how far, how softly and which kinds, at every level. A reveal's direction is dealt (`motion.md`). It comes from the visitor's state of mind, not a wish to impress. `deal.js` prints it from the trade (`--temper` sets it); offer it in the question message for the owner to correct.

| | Who | Speed and curve | What moves | Never |
|---|---|---|---|---|
| **Gentle** | Worried visitors, or ones deciding something serious: a hospital, a cancer or fertility clinic, a hospice, therapy, a funeral director, law, finance, a charity, a public service | 0.8 to 1.4s, a soft ease-out (`cubic-bezier(.22,1,.36,1)`), travel under 24px, lines 0.08 to 0.12s apart | Headings line by line; pictures open by a slow mask or a fade and drift 2 to 4%; one quiet moment | Letters flying in, marquees, a custom cursor, horizontal scroll, a loader, bounce or spring, a pin longer than one screen, anything that makes the visitor wait or chase |
| **Composed** | Most businesses: hotels, restaurants, property, architecture, food and drink, wellness, makers, shops, software | 0.6 to 1s, a strong ease-out (`cubic-bezier(.19,1,.22,1)`), lines 0.04 to 0.1s apart | Headings through a mask; pictures open by mask or clip and scale or drift 6 to 10% as they pass; one pinned scene of up to a screen and a half | Marquees, a custom cursor, a loader |
| **Lively** | Visitors who came to browse and be entertained: a studio, a portfolio, fashion, a launch, music, games, a drinks or snack brand | 0.4 to 0.8s, the same strong ease-out, letters 0.01 to 0.02s apart | Letter and word reveals, marquees, a cursor that answers, horizontal and pinned scenes, as the level allows | Nothing beyond the floor below |

A gentle showpiece (a retreat, a memorial) gets the level's scenes and smooth scroll at gentle speed, with the gentle nevers; a lively moment (a snack brand's landing page) too. When brief and trade disagree (a playful children's dentist), ask.

From 25 recent award-winning business sites (2026): 18 of the 21 seen scrolling use smooth scroll; about 15 reveal headings from a mask, each repeating one reveal down the page; 13 open pictures by mask or clip and 14 scale or drift them; 15 have a pinned scene. Reveals run 0.4 to 1s on strong ease-outs. Fourteen of 19 hold the page behind a loader for a median of five and a half seconds; not copied here.

## The floor holds at both levels

A showpiece loosens nothing in `SKILL.md`, "Rules that always hold":

- **Readable and reachable without waiting.** Content is in the HTML, shown without script; the action works from the first frame. A preloader only for a real load (section 4).
- **The keyboard works everywhere**: links, the menu, the toy (by buttons), focus moved to the new heading after a transition.
- **No scroll-jacking on touch.** Phones scroll natively (Lenis `syncTouch` off), get no pin, and scroll speed never changes where people read.
- **Reduced motion gets finished static states**, designed, not blank: no smoothing, pin or loader, and no WebGL layer started.
- **Budget.** Motion code under 50 KB gzipped for a moment, 120 KB for a showpiece (GSAP + ScrollTrigger + SplitText + Lenis + OGL is about 95 KB; three.js alone about 186 KB, so it needs a reason). LCP under 2.5 s, CLS under 0.1 (`motion.md`, M38); `--perf-scroll` within its limits.

## Libraries (pinned; checked 26 Nov 2026 with `npm view` and the downloaded packages)

| Library | Version | Licence | How it ships here |
|---|---|---|---|
| gsap (+ ScrollTrigger, SplitText) | 3.15.1 | GSAP Standard "no charge" licence (gsap.com/standard-license): free on sites, commercial included; bars no-code animation tools | **Not vendored**: the licence grants use on sites, not plainly redistribution in another package. Starters load `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/{gsap,ScrollTrigger,SplitText}.min.js` (byte-identical to npm, checked by hash). A site using it downloads its own copy, notices intact. |
| lenis | 1.3.28 | MIT | Vendored: `vendor/lenis-1.3.28.min.js`, `.css`, `lenis-LICENSE.txt` |
| ogl | 1.0.11 | Unlicense (public domain) | Vendored as `vendor/ogl-1.0.11.global.js`: jsDelivr's bundle exposed as `window.OGL`, so it runs from a plain script over file:// |

Optional, with a reason: `matter-js@0.20.0` (MIT) for real rigid bodies; `swup@4.10.0` (MIT) only when a canvas must survive page changes. Not used: Barba (stale), Theatre.js, WebGPU.

**Out of scope, never faked:** custom 3D models and scenes, image-sequence product turns, Rive, Spline or Unicorn Studio content. Wire one in if the owner supplies it; otherwise say so and build without it, never primitives posing as a product.

## The techniques

For all: start states set by script, not CSS; measure after `document.fonts.ready` and the pictures' `load`; curves and durations from `motion.md` (M14, M15; in GSAP, `expo.out` to arrive, `power2.inOut` to move); steps overlap rather than queue.

**1. Smooth scroll** (moment, light; showpiece) · `smooth-scroll-scene.html`
- Setup: `new Lenis({ anchors: true })`, `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`, plus `lenis.css`. `syncTouch` off, `respectReducedMotion` on.
- Goes wrong with: two rAF loops; lerp under 0.07; scrolling panels without `data-lenis-prevent`.

**2. Pinned scene** · `sticky-scene.html` or `smooth-scroll-scene.html`
- Earns its place when three or more things change together to explain one idea; one simple scrub is CSS (`motion.md`, M24).
- **Which**: one simple scene, or no download possible: `sticky-scene.html` (a sticky stage, one 0-to-1 `--p`, beats in CSS). GSAP only when the project has it or can fetch it, for several timelines.
- GSAP setup: one `gsap.timeline` with `scrollTrigger: { pin: true, scrub: 0.5–1, end: '+=150–300%' }` and labelled beats, inside `gsap.matchMedia()`: wide screens get the scene, phones short reveals without a pin, reduced motion the end state; every screen of the pin changes something (`motion.md`, M26).
- Goes wrong with: measuring before fonts; the mobile address bar (`ignoreMobileResize`); text read while it moves; pins over three screens.

**3. Split-text reveal** · `split-headline.html`
- For a line-based reveal: the first screen's headline, or one display line a section; not body text.
- Setup: `SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit })`, returning the tween from `onSplit`; the default `aria: 'auto'` keeps the heading one sentence. Pad the masks for descenders. Hide the headline only by a class set in `<head>`, with a 1.5 s failsafe. Stagger as `motion.md`, M22.

**4. Preloader with hand-off** (showpiece only) · `preloader.html`
- Only when the first screen waits on something real and heavy (a texture, a film still, a WebGL first frame), not fonts; otherwise none, and the plan says why. Lifts by 3 s at most; skipped on return visits and under reduced motion.
- Setup: wait for real things (fonts, pictures `decode()`d, the first WebGL frame) with `Promise.race` and the cap; count real progress; the loader's last frame is the hero's first, in one timeline; the page ground is the loader colour; a failsafe removes it if the hand-off has not begun.
- Goes wrong with: fake timers; an asset that never resolves; a long loader hiding the LCP element.

**5. Page transitions** · `transition.html` + `transition-project.html`
- Setup: `@view-transition { navigation: auto }`; `view-transition-name` on the shared picture (only the card being opened); `object-fit: cover` on its snapshots; `pagereveal` moves focus to the new `<h1>`; under 800 ms; reduced motion `navigation: none`. No library. Chrome and Edge 126+, Safari 18.2+; same-origin http(s), not file://.
- Goes wrong with: fading both pages at once (the bare canvas flashes white: keep the old page opaque, move the new one over it); two elements sharing a name; long transitions replayed on Back.

**6. WebGL pictures** · `webgl-image.html`
- A picture-led site's one WebGL layer.
- Setup: one fixed canvas, one OGL plane per `<img data-gl>`, its rectangle read each frame and on resize, scroll, fonts and pin refreshes; the bend stays inside the picture's box; DPR capped at 2 (1.5 on touch); the loop stops when nothing moves.
- **A blank box is impossible**: each `<img>` stays visible until its plane is drawn in place and read back (`readPixels`) as not blank, again after any layout change. No WebGL, a lost context, a read-back error or a plane blank after a second leaves the plain `<img>`; touch gets the scroll bend only.
- Goes wrong with: cross-origin pictures without CORS, or local files over file://; a picture showing twice. `shot.js --check` flags a canvas over a picture that captures as one flat colour (`blank-canvas`).

**7. Shader ground** · `shader-background.html`
- One full-screen triangle, DPR 1, at most 30 fps, paused off screen or hidden; reduced motion draws one frame. A CSS ground shows until the canvas draws, or for good if it never does. Text sits on a solid panel.
- Tie it to the subject (contours, weave, paper, tree rings); a drifting colour blob is the generic look.

**8. Horizontal gallery** · `horizontal-gallery.html`
- Pictures only. Default: a native scroll-snap row (`motion.md`, M27); script pins it into a sideways walk only on wide screens, fine pointer, motion allowed; scroll distance equals sideways distance.

**9. Kinetic type** · `kinetic-type.html`
- Two to five words whose weight, tracking and position follow scroll: CSS `animation-timeline` on a named view timeline, a ten-line script fallback, a variable font with a wide `wght` axis. The finished state is the CSS default; the last third of the stage holds still.

**10. The toy** (showpiece, optional) · `signature-toy.html`
- One per site, from the trade's own verb, beside the content (`motion.md`, M2). Starts still and readable, with buttons for keyboard and touch; its loop runs only while something moves. Matter.js only if a 50-line integrator will not do.

## Check it moving

In round 1 (`build.md`, "The rounds") with `verify.md`, "Motion capture", reading every contact sheet; then `finish.md`.
