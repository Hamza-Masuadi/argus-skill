# Commands

Seven named commands. Each is a short route; the rules it applies live in the file it names. In an existing system, every command works toward that system, not toward this skill's taste.

## polish

The final pass on a screen that already works. Polish changes how finished it feels, never what it is. First say which job it is (`review.md`, "Which job"): rework means polish cannot fix it, so say so and propose the larger job; leave means say so and change nothing without a yes. Then work in this order, because earlier fixes move later ones:

1. **Alignment.** Merge edges that are nearly aligned; near-misses of 1-4px are what make a screen feel off.
2. **Spacing.** Snap every gap to the scale; space inside groups smaller than between them.
3. **Type.** Remove sizes and weights that differ without meaning; fix awkward breaks in headings.
4. **Colour.** Replace raw values with tokens; check muted text and text on colour for contrast.
5. **States.** Tab through every control; add the missing hover, focus, pressed, disabled and loading states.
6. **Edges.** Radii consistent and nested correctly; borders one weight; icons one set.
7. **Copy.** Buttons name outcomes; one capitalisation rule; cut filler words.
8. **Extremes.** Narrowest width, long content, empty content, dark mode if supported.
9. **Finish.** The rest of `finish.md` (left-over text, page basics, real characters, line endings, one motion vocabulary, the footer answering the hero).

Change nothing a user would call a redesign. Every change must be explainable in one clause. Report the changes grouped by pass, then anything noticed but left alone.

## audit

Follow `audit.md` independently of the design stages. Audit a screen, flow or site without changing it. Only an explicit fix request continues from the ranked findings to repairs and matched before/after screenshots. `shot.js --audit` gathers the evidence; the agent inspects it and makes any requested fixes.

## typeset

Fix the typography (`type.md`). List every distinct combination of family, size, weight, colour and line height in use; messy screens have twelve or more, good ones five to seven. Map every piece of text to a role (display, heading, body, small, data), give each role one size, at most three weights, measure 45-75 characters, tabular figures where numbers line up. A new face comes from `deal.js list fonts --tag <class>`. Report the before and after count and the role table.

## colorize

Fix or introduce colour (`colour.md`). List every colour in use and its job; merge duplicates into roles (surface, text, muted, border, accent, status). One accent, for the action and the current selection. Status colours separate from the accent and never alone. Measure every text pair. Adding colour to a grey interface: where it carries meaning first, then, if the brand needs presence, one large committed area instead of tints everywhere. Report the role table with values and measured contrast.

## animate

Add motion for a stated purpose or remove effects with none (`motion.md`; safety in `craft.md`). Operate surfaces get feedback and state changes only. Choose only relevant effects from `effects.md`. Capture the actual sequence; use `--interrupt` on reversible toggles (`verify.md`). When asked to calm a page, cut in this order: motion with no subject, looping decoration, scroll-linked effects, then long durations. Report each change and which fallbacks were checked.

## simplify

Remove what is not earning its place. State in one sentence what the user is here to do, then sort every element: **essential** (keep, make it more prominent), **supporting** (quieten, or move one step away) or **decorative** (remove, unless it is the one deliberate piece of character). Then reduce choices, words, containers, styles and steps. Never remove what users need to feel safe (prices, consequences, a way back); removing a feature is a product decision, so propose it.

## variants

Use Studio: `brief.md`, `ideas.md`, `directions.md`. Three distinct alternatives by default; respect an explicit count. For a dashboard, tool or app use working-screen roughs (`product.md`, `app.md`). Follow the single chooser handoff in `directions.md`. For variants alone stop after recording the choice; don't build the rest without a build request.
