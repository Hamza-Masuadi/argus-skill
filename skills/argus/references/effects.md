# Effects: names to think with

A knowledge base, not a kit and not a quota. It lists effects by the names designers use, with what each is for and where it goes wrong, so you can reach past the two or three you would use by habit. Pick what this page needs; a good page often uses three or four, and a calm one fewer. Nothing here must be used.

## Making one

- **In a React project**, install the real component from a library the project already uses, or from a well-known open one (React Bits, Magic UI, Aceternity UI, Animate UI, Vengeance UI; Motion or GSAP underneath). Read its licence first, add only what the page uses, then restyle it to the subject: its colours, its shapes, its timing. A component left as shipped is recognised on sight.
  - **With a `components.json`** (a shadcn registry project), install through it: `npx shadcn@latest add <registry-url-or-@name/item>` writes the source into the project, so it is the project's code from then on, pinned and editable. Read the item's licence field first; an item marked unknown or with no licence is a reference to rebuild from, never installed. Run the type check after installing (some registries expect a different primitive API) and record each item, source and licence in the project's credits.
  - **For app screens** (dialogs, tabs, menus, accordions, checkboxes), prefer animated versions of the accessible primitives the project already uses over hand-rolled transitions: they keep focus handling and ARIA intact. Animate UI wraps Radix, Base UI and React Aria this way, and its provider's tempo setting is tied to the page's motion tokens, never left at its default.
  - **Searching a large registry** (21st.dev and similar) is for finding a starting point when the project has one, never for the look: the most popular items are the most recognised. Pick, then re-token.
- **Anywhere else**, build the technique directly: CSS first (transitions, `@starting-style`, `animation-timeline: view()`, view transitions), GSAP for sequences and pinning, canvas or WebGL only from a showpiece starter (`showpiece.md`).
- **Always**: the finished state is in the markup and shows without script; reduced motion gets the end state; touch and keyboard reach everything; nothing covers text, a form or the action (`craft.md`). Then look at it running (`shot.js --hover`, `--arrival`, `--scroll-frames`): a description is not the effect.

**Asked** marks effects built only when the owner asked for one. **Showpiece** marks effects for the showpiece level only.

## Type

- **Line reveal**: headline lines slide through a mask, from any edge; once per screen.
- **Word or letter stagger**: short display lines only. Slow and tiring on a sentence.
- **Scroll-fill statement**: one sentence fills with ink as it is scrolled. For a single belief; never for information.
- **Variable-font shift**: weight or width answers hover or scroll, on a few words, with a variable face.
- **Highlighter or underline draw**: marks the one phrase that matters.
- **Counting figure**: a real number counts once, final value in the markup. Not a row of four.
- **Text on a path, seal or ring**: a badge or stamp from the subject.
- **Kinetic or marquee type**: lively brands and showpieces. Not calm trades; never the only place something is said.
- **Scramble, decrypt, typewriter**: technical or game subjects, rarely.

## Pictures

- **Clip reveal**: the picture opens from an edge or a shape from the subject.
- **Scale settle**: arrives slightly large and settles. Quiet; suits calm pages.
- **Slow push**: a still drifts a few percent, for a full-bleed opening without video.
- **Muted loop**: a short video where being there is the offer (`heroes.md`).
- **Frame to full-bleed**: a framed picture grows to the edges as it is scrolled.
- **Depth layers**: a cut-out over type, or layers moving a few percent apart. Subtle or not at all.
- **Second picture on hover**, **duotone to colour**: for cards and rows of things.
- **Before and after**: a slider, when the offer is a change you can see.
- **Shared-element open**: a thumbnail grows into its detail (view transitions).
- **Galleries**: mosaic, horizontal drag, contact sheet; circular or infinite ones are **showpiece**.
- **Pointer trail of pictures**, **WebGL ripple or distortion**: **showpiece**.

## Scroll

- **Reveal on enter**: the dealt one per kind of content (`motion.md`).
- **Ground shift**: the page colour eases from chapter to chapter.
- **Path draw**: a line, route or outline completes as it enters; an object may travel along it.
- **Progress rail or index**: shows where you are on a long page.
- **Horizontal track**: a row of pictures moves sideways. Only when each item is a picture.
- **Pinned scene, scroll timeline, stacking cards**: **asked**, or showpiece.
- **Smooth scroll, scrubbed video or image sequence, velocity skew**: **showpiece**.

## Pointer

- **Preview pane**: hovering a list row shows its picture or detail beside it.
- **Direction-aware fill**: the fill enters from where the pointer came.
- **Magnetic button**: the main action leans towards the pointer. One, not all.
- **Spotlight**: a soft light follows the pointer across one card or band.
- **Tilt**: a single object, not every card.
- **Custom cursor or follower**, **click sparks**: **showpiece**; off on touch.

## Grounds and atmosphere

- **Grain**: a fine texture that stops flat colour looking digital.
- **A pattern drawn from the subject**: contour lines, a weave, a grid from the product.
- **Soft gradient or mesh, still**: one, from the picture's colours.
- **Moving shader ground, particles, beams, light rays**: **showpiece**, restyled, behind nothing that must be read.

## Navigation and lists

- **Full-screen menu** with large staggered links; **pill or dock navigation**; **header that condenses** on scroll.
- **Tabs with a sliding marker**, **accordion**, **row that expands in place**.
- **Page transition**: one shared element, or a short wipe (**showpiece** for more).

## Small answers

Press spring on buttons, an arrow that travels, a toggle that snaps, copy confirmed in place, a field label that floats, success that morphs from the button, a toast. Every control gets one; they are quiet and fast (`motion.md`, "Timing").

## Drawn

A line drawing that completes on arrival, an annotated photograph, a shape that morphs between states, a route or map, a chart of the business's own figures, a window cut in the subject's shape, an icon that moves once. Drawn for this subject (`bespoke.md`).

## Objects and toys

A 3D object that turns, a globe, something to drag or throw: **showpiece**, and only when the object is the product or the point.

## Recognised on sight

These read as generated because every generated page has them: a moving gradient-blob ground, glass cards, shiny gradient text, a glowing bento grid, a logo marquee, a typewriter headline, a row of counting stats, tilt on every card. Use one only when the subject calls for it, restyled so it is this page's and not the library's.

## Choosing

1. Say what the visitor should feel or notice that a still page would not give them.
2. Pick the fewest effects that do it, from one family of movement (`motion.md`, "Timing").
3. Spend them where the page is meant to be rich (the direction's Moments); leave the rest quiet.
4. Look at them running. Remove any that slows reading or looks like a demo.
