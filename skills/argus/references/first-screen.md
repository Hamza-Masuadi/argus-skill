# Stage 4: the first screen, to finished quality

**If `.argus/run.md` exists, read it first**, and again after any compaction.

In Studio inspect the first screen before building the rest. In Standard use this bar on the first screen of the normal review. Roughs stop before the bar.

Produces: the first screen at finished quality, its tokens, and the bar's answers in `run.md`.

## Compose it first

The direction's concept and Signature are on this screen, large and literal enough that a stranger could name it in four words after five seconds. Before any markup, work through `compose.md`, "The first screen, in order", and write in `run.md` the intent sentence, what leads (words, picture or object), the one relationship, and what each thing is anchored to. A rough gets the same four lines, briefly.

## The rules, most important first

- **In five seconds a stranger sees what it is, who it is for, and the action.** Everything here serves that, copy before layout. The floor fails here most often, as does dropping the visual that explains the claim for a bigger headline.
- **Proof near the action**: one line (the rating and its count, say) when the owner supplied it. Without proof, omit it. Never invent it.
- **About five groups**: the header, the headline with its subhead, the action with one reassurance line, the proof line, and the picture. A booking or order form, or the one card holding it, is one group and may be the action; quotes, counts, repeated ratings and a second link go below. The checker counts each text block more than 14px from the next as its own group, so these five measure up to seven; `hero-crowded` prompts above seven.
- **Something answers the visitor**: controls show hover, press and focus; the action is there from the first frame. An arrival is optional (`motion.md`, "How much").
- **The header is designed from this site**: the name, the one action and only links to real sections worth jumping to. Check it against the actual background.
- **Type and tokens are set here.** Load each face from the exact stylesheet URL `deal.js show` gives (a guessed URL falls silently into the fallback), with `font-display: swap`, preload the display file, and never judge a capture before `document.fonts.ready`. Colours go in as role tokens (`colour.md`, "Tokens").

## The bar

Judge the captures as if someone else made them. Studio can batch the first screen with `shot.js <url> --widths 390,1440,1920 --between --check --thumb`; in Standard use the round's captures. Answer at the widths actually checked:

1. In five seconds, at 390 and 1440, can a stranger say what it is, who it is for, and what to do? If the owner gave proof, is one line of it near the action?
2. At any width, does anything cover, cut across or collide with text, a form, a price or the action, or does any picture show as an empty box? Is any headline over a face or a blurred area?
3. Is every picture sharp, well lit and clearly this kind of business?
4. Is the action obvious, and does it work? Is any product shown here the working one, not a copy? Its minimal target (the form or booking step, unstyled is fine) is built now. A headline pair that fails the offer test is a "no" here.
5. Does it fit this business and its visitors: would the owner and their customers recognise it as theirs?
6. Would you show it to the owner as finished: one thing clearly leading, the one relationship visible, aligned edges, type set by eye, composed at 1920? Does the thumbnail show one dominant shape and a clear second?
7. The swap test: with another business's name on it, would it look wrong? If not, the idea is not carried: add something only this business has (a price, a place, an hour), not props.

A "yes" to the second, or a "no" to any other, is a concrete finding. Correct it within the effort budget. Try a split, a different crop or a separate caption if they read better. Keep the user's choices and report unresolved issues.

## What to read

- **Whole**: `compose.md`.
- **In part**: `deal.js show <hero id>` for the dealt composition (its layout, build notes and failure), then the `heroes.md` section for its family: Picture and type, Full-bleed openings, Cut-outs, Collages or Type-led heroes; `motion.md`, "How much"; `colour.md`, "Tokens"; `type.md`, "Sizes"; `craft.md`, "The header and the footer"; `pictures.md`, "Cropping and text on pictures", if photographs.
- **Query**: `deal.js show <id>` for each dealt item (a face's stylesheet URL and licence).
