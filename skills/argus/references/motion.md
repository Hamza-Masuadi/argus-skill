# Motion and interaction

Contents: **How much** · **Choosing** · **Effects** · **Timing** · **Mechanisms** · **Limits** · **Verify**.

For pages; apps use `app.md` ("Building screens", Feel; timing under "An HTML prototype"). `craft.md`'s layers and safety rules hold here. **The reveals are dealt.** A reveal is part of the site's character, like its typeface: the same fade-up on every site is as much a default look as the same font. Each direction's `Motion:` line names an arrival and one reveal each for headings, pictures and lists, fitted to the temperament; build each from `deal.js show <id>` and hold it down the page. If one fights the content or concept (a wipe across a centred single word), swap it from `deal.js list motion` and note it in `run.md`; never back to rising everything by habit. `showpiece.md` owns the level, the choreography and its libraries; this file owns timing, hovers, reveals and limits at both levels. Motion shows what responded, where it came from, what changed; a page where nothing moves looks unfinished.

## How much

**M0. Three levels, chosen by the owner** (`ask.md`, question 4; `showpiece.md`). **Still**: the owner asked for no motion; controls still answer (hover, focus, press), nothing else moves, and `<html data-argus-motion="still">` records it. **Moment**, the default for business pages, is the baseline: a first-screen arrival, smooth scroll, a heading reveal in every section, pictures that open as they enter and drift or scale slowly as they pass, lists that step in (each kind its dealt reveal, repeated), other content varied (a rule draws; not one reveal on everything), visible hover, focus and press on everything interactive, and one choreographed moment tied to the page's idea. **Showpiece**: the baseline plus the rest of `showpiece.md`. **The temperament** (gentle, composed or lively; `showpiece.md`, "Temperament") sets speed, distance and which kinds may move, at any level: a cancer centre and a sneaker launch may both move all the way down, but not alike. "Quiet" or "minimal" decides how much moves and how loudly, not whether anything moves.

**M1. Size motion to the direction.** Minimal: quiet reveals, a short arrival, two good hovers (M4), nothing following the pointer. Picture-led: the pictures may answer (a second picture on hover, a slow push-in, a muted opening loop with a pause control, `pictures.md`); type stays still. Expressive: an interaction from the subject and one scroll moment.

**M2. An interaction from the subject** comes from the trade's own verb (pour, stitch, stamp), sits on the picture or product, never over text, a form or the action, and works by touch and keyboard.

## Choosing

**M4. Every hover gives feedback; the best also show something wanted** (a second picture, the price, the next step). On links and buttons an underline, fill or small lift is enough.

**M5. Different content may hover differently** (links, pictures, rows, the action); two or three kinds a page are plenty.

**M6. Supporting effects echo each other** in easing, shape language and direction.

**M7. At most one arrival:** three to five steps under about 1s; an intro mark at most 600ms, once per session; no curtain, no sound by default. A showpiece's preloader is the one exception (`showpiece.md`, 4).

**M8. Reveals are gentle and never hide content:** short, one dealt style per kind of content, softer on a calm page. Content shows without script.

**M9. Navigation and buttons stay quiet:** a fill or colour change and a press state.

**M10. A scroll moment** (the subject changing state, a drawing that completes, a picture that grows) **is an option** for picture-led and expressive pages: one per page, where it explains something. **A pinned (sticky) step sequence or a scroll timeline is not the default moment:** build one when the owner asked or the level is showpiece (up to three, `showpiece.md`); the checker reports it (`pinned-steps`). Otherwise a day, a process or a history is a plain row, a numbered list or one drawing that completes as it enters.

## Effects

**M11. Choose from `effects.md`** what this page needs, or none.

**M12. Make it for the stack:** in React, the real component from a known library, restyled; elsewhere, CSS or GSAP. Paste `assets/motion-tokens.css` once into `:root` for the timing names. Keep the reduced-motion, touch and keyboard handling.

**M13. Judge it running** (M39) and note it in `.argus/run.md`.

**M13a. The moments are made here,** for this subject (`ideas.md`, `bespoke.md`), not taken whole.

## Timing

**M14. Curves by purpose:** enter and respond `--ease-out` (`cubic-bezier(.22,1,.36,1)`); move across the screen `--ease-in-out`; leave `--ease-in` or a faster ease-out; scroll-scrubbed linear; nothing time-based linear.

**M15. Durations by size and distance:** feedback under 300ms (`--t-fast` 180ms); press visible within 100ms, scale 0.97; focus instant; small states 200-300ms; menus and sheets 300-500ms from their edge; page-scale reveals 600-900ms; counting 600-1000ms; ambient cycles 6s or more; exits two thirds of the entrance.

**M16. Hover in 150-250ms, out 300-400ms or instant;** menus and previews open after about 100ms of rest and close after a grace delay; a second tooltip shows at once.

**M17. Hover uses transitions,** which retarget mid-flight; gestures keep their release momentum.

**M18. Origin:** popovers scale from their trigger, fills from the entry point, nothing from 0 (start at 0.9-0.97).

**M19. High-frequency and keyboard-driven actions get no animation.**

**M20. Springs through `linear()`** inside `@supports` with a bezier fallback (`--spring` over `--t-slow`, `--spring-soft` over `--t-base` or `--t-slow`, as `motion-tokens.css` sets them); JS springs for things often interrupted, since CSS springs reverse abruptly.

**M21. Overshoot on movement only,** not opacity or colour.

**M22. Stagger:** characters 15-30ms, words 30-50ms, lines and items 50-80ms; total near 400-500ms, or the first six then the rest together.

**M23. Pointer smoothing:** lerp 0.1-0.2; magnet 0.2-0.4; tilt at most 6-8deg, one card a page; parallax 5-30px by depth.

## Mechanisms

**M24. Scroll-linked motion is CSS** (`animation-timeline: view()` after the `animation` shorthand, in `@supports`, finished state elsewhere); once-only reveals use `craft.md`'s observer, watching a wrapper and animating its child; GSAP only for multi-step timelines or pinning, reported.

**M25. Smooth scroll is light and never in the way.** At moment and showpiece, Lenis on GSAP's ticker (`showpiece.md`, 1); touch, reduced motion and keyboard paging stay native, in-page links land exactly, and forms, app screens and tool pages are never smoothed.

**M26. A sticky scene is as tall as its steps,** 50-70vh apart, stage leaving with the last step, stacked on phones, scroll speed untouched (`flow.md`).

**M27. Horizontal rows are for galleries,** never ordered text; on phones a native snap row, next item showing, best first, focusable with an `aria-label`.

**M28. A marquee carries real content in its own band,** never over or behind anything (forms, prices, text, a photograph; `covered-content`); 20-40s a cycle, a pause button, paused off screen, on hover and on focus, scrollable under reduced motion, its duplicate `aria-hidden` and `inert`.

**M29. List to detail uses a shared view transition** (`showpiece.md`, 5; the shared picture alone is fine at moment level); focus moves to the detail's heading.

**M30. Guarded exceptions:** headlines split by authored lines with an `aria-label`; variable-font weight on a few fixed-width words; real figures counted once, final value in the markup; canvas or WebGL only when the product is the object, or as a showpiece's one WebGL layer (`showpiece.md`, 6 and 7).

## Fit

**M31. Calm and trust-led trades** (clinic, law, care, finance) get quiet effects (picture reveals, a drawn line, a clear hover), no glitch, scramble, cursor followers or page marks; lively ones may take fills, a sticky scene, a marquee in its own band.

## Limits

**M32. Animate transform, opacity, clip-path, mask and `stroke-dashoffset`;** never width, height, top, left, margin or padding; filters on small areas; `will-change` only while active.

**M33. Pointer loops read no layout** (cache rects on enter, resize, scroll), run one rAF loop that stops when settled, off screen or hidden, and use passive listeners, keeping INP under 200ms.

**M34. Pointer effects need `(hover: hover) and (pointer: fine)` and no reduced motion;** every hover reveal has a tap or inline equivalent.

**M35. Every pointer effect has a focus or button equivalent;** a hover picture is placed from the focused row's rect.

**M36. Reduced motion keeps end states:** followers fixed or off, scrubbed effects on their last frame, parallax, velocity skew and sequences off.

**M37. Keep the system cursor;** overlays `aria-hidden`, `pointer-events: none`, off the text being read and the focus ring; cursor labels repeat the accessible name; drag, hold and draw have a single-pointer alternative.

**M38. An effect is wrong when** it delays or moves the action, covers or crosses content, plays on frequent controls, costs LCP (2.5s) or CLS (0.1), or shows two clocks in different states (drive them from one value).

## Answering the person

Reveals and arrivals are motion the page performs; this is motion that answers someone using it. Every control, menu, sheet, tab and carousel gets it, at every level, still included.

**M40. Answer on press, follow the finger.** The press state shows on pointer-down, not on release. Something dragged moves with the pointer, kept at the point where it was grabbed (pointer capture, the grab offset kept), and the screen answers through the whole drag, not only when it ends.

**M41. Everything can be changed halfway.** Whatever opens, closes, slides or switches turns round from where it is when clicked again: start each animation from the live on-screen value, never from where the last one would have ended. State changes on the click; the animation only shows it. Never disable, ignore or queue a click while something moves. Escape halfway closes, and focus returns to the trigger. Check it with `shot.js --interrupt` (M39).

**M42. Bounce is earned.** Settle without overshoot by default. A little overshoot only when the person's own movement carried speed into it: a flick, a throw, a released drag. A menu that fades in never bounces.

**M43. A release keeps its speed.** When a drag ends, the animation starts at the pointer's speed, so there is no seam. Where it comes to rest is projected from that speed (`rest = position + (v / 1000) * d / (1 - d)`, v in px/s, d about 0.998, 0.99 for snappier), then it snaps to the stop nearest that point, not the one nearest the release. Past an edge, it follows less the further it goes (`x * D * 0.55 / (D + 0.55 * |x|)`, D the element's size) instead of stopping dead. A drag commits to a direction after about 10px.

**M44. It leaves the way it came.** A panel leaves by the edge it entered from; a menu or popover grows from its trigger (M18) and shrinks back into it.

**M45. Three settings, not one.** Reduced motion swaps travel for a short cross-fade, and feedback stays. `prefers-reduced-transparency` turns translucent surfaces solid. `prefers-contrast: more` gives solid surfaces and a defined border.

## Verify

**M39. `shot.js`** (`verify.md`, "Motion capture"): `--hover <target>` for hovers and interactions, `--frames N --every MS` for a loop, `--scroll-frames N` for a scroll moment, `--reduced-motion` for end states; `--interrupt <target>` for anything that opens, closes or switches (M41); a scene, arrival or page transition also `--scenes`, `--arrival`, `--transition` (over http), `--motion-metrics` and `--fallbacks`, and a showpiece `--perf-scroll`. Read every contact sheet.
