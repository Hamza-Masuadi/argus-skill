# Heroes

Contents: **Choosing a composition** · **Picture and type** · **Full-bleed openings** · **On the first screen** · **Cut-outs** · **Collages** · **Type-led heroes** · **Honest limits**.

The first screen's composition. What every first screen must do, and the bar, are in `first-screen.md`. Compositions are data: `node "<skill>/scripts/deal.js" directions ...` deals one per direction, fitted to its kind; `deal.js show <id>` gives build notes, fit and failure; `deal.js list heroes --tag minimal|picture-led|expressive` lists the ones for a kind.

No composition is strong in itself; any is weak when unclear, crowded, poorly pictured or colliding.

## Choosing a composition

**H7. Start from the dealt composition and check it against what leads**, what pictures exist (`pictures.md`) and the direction's kind. Swap it for a reason (it fights the pictures, the taste or the idea), from `deal.js list heroes --tag <kind>`: the deal keeps you off habit, not a rule.

**H8. Each direction in a set uses a different composition.** One arrangement in three paints is one direction.

**H9. Fit the composition to the kind.** Minimal: a headline at a comfortable display size with space around it, the action, one proof line if the owner gave one, and one sharp picture or none (`quiet-statement`, `letter`, `ruled-offer`, `trade-board`, `plain-object`, `centred-frame`, `drawn-subject`, `headline-then-photo`, `quiet-field`, `contact-sheet`). Picture-led: the photograph or product as large as it stays sharp, type quiet on its calm area or beside it (`photo-with-headline`, `picture-title-centred`, `picture-name-foot`, `artwork-whole`, `photo-caption-bar`, `full-bleed-corners`, `full-bleed-video`, `window-video`, `contact-sheet`, `photo-then-label`, `frame-to-bleed`, `centred-frame`). Expressive: type at scale, a cut-out, a working object or a drawn world, with something live.

## Picture and type

**H11. A side-by-side first screen** (text in a column beside a picture, device or drawing: `calm-split`, `split-device-straddle`, `split-colour-fields`, `stacked-cards`, `sticky-index`) **is never dealt or swapped to unless the owner asked for one or a form or tool must sit beside the headline** (`deal.js --allow side-by-side`, or `--needs form-in-hero`; then one direction at most): the owner's standing preference, since every generated page falls into it. **Words as a column in one half of a full-bleed picture count the same** (the checker's `hero-split`); on a full picture the words go across it, low as a short cover line, or above or below it. When asked for, it fails if the photograph is weak or small, or the column crowded.

**H12. A photograph, a muted loop or one piece of artwork filling the whole first screen, with the words set on it,** is the opening owners pick most; with photographs, the picture-led direction is dealt one. The words sit on the image, never over the subject (H16a-H16h).

**H13. Type crossing a picture is an option for an expressive direction,** when the picture has a calm area or a cut-out subject and every word reads. Build it as a stack (`grid-area: 1 / 1` with `z-index`), check the contrast on the pixels, and recompose at 390.

**H14. Match the ground to the photograph** when they meet: sample its white or wall as `--c-ground` (`colour.md`).

**H15. One picture treatment per page**, carried by every picture (`pictures.md`, "One set").

**H16. Crop for the subject:** keep it whole when the visitor needs to see it (a product, a room, a face); crop at an edge only when that adds scale and loses nothing needed.

## Full-bleed openings

Left alone, a builder boxes the words (a bar under the picture, a panel on it, a column beside it) to get past the rules on faces and contrast, making a banner. Done as below, the screen stays one image.

**H16a. Use it where being there is the offer:** places, hotels and hospitality, food and drink, travel and the outdoors, fitness, fashion, events, venues. Not for software (the product working is the picture), not where a photograph adds nothing (accountancy, legal, insurance), and not with a weak picture: then a split or type-led opening is better.

**H16b2. One tone.** Type reads best on dark or one-tone pictures: dusk, night, overcast, low interior light, or graded that way (darker, less saturated, one colour cast from the subject), with the same grade on every picture down the page. Bright, many-coloured midday fights the words. When pictures are made or chosen for this page, ask for that light first.

**H16b. Choose the picture for its calm area** as much as its subject: sky, a wall, water, a table top, an out-of-focus foreground, a third of the frame where nothing happens. No calm area, no text on it: the words go on a solid band below or beside.

**H16c. Make the calm area work:** crop with `object-fit: cover` and move the focal point with `object-position` per width (`--focus: 30% 60%` at 1440, another at 390) so the subject stays whole and the calm third stays under the text at every width.

**H16d. Make the words read without boxing them.** In order: a real calm area (H16b); a picture whose light carries white type on its own (H16b2); an even grade of the whole picture (darker and a little less saturated, or lighter for dark type) that keeps its detail and colour; a soft gradient on the text's side. Check 4.5:1 on the actual pixels at every width. Never a black sheet that turns the picture to mud, and never text over a face.

**H16e. One type decision, pushed.** Ten words at most, in two or three lines. Either the headline is the event (70% of the screen's width or more, light or regular weight) or the picture is, and the headline is small and exact on it (a third of the width or less, medium weight or heavier). Go all the way: the timid middle is a template's.

**H16f. The action is visible on the first frame**, at 390 as at 1440; on a phone the picture may sit above, with the words and action on the ground below (`photo-then-label`).

**H16g. What follows keeps the opening's light:** the next section continues its palette (sampled from the picture), type and calm, with one more picture within the next screen or two, not a jump to a stock card grid.

**H16h. Nothing segments the screen, and little is on it.** No solid bar along the foot, no panel or card over the picture, no column beside it, no row of badges or facts across it; the header is transparent on the picture. It holds the name, three or four links at most, one action, the headline and at most one short line; the second button, price note, reassurance, rating and facts go in the first section below. A bar under the picture (`photo-caption-bar`) is for a picture with no calm area that cannot be graded, and you say so in the record.

**H16i. Artwork instead of a photograph** (`artwork-whole`): when the business has no photograph worth a whole screen and artwork can be made (drawn, rendered, or generated where the tool can), one scene in one style fills the screen the same way, with an empty region for the words. Mixed styles, mush lettering and odd hands fail it.

Video openings follow the same rules, plus `pictures.md`, "Video".

## On the first screen

**H18. An interaction, when the direction has one, lives where it means something:** on the picture or the product, or as the working form; never as a widget pasted beside an unrelated photograph. Annotations on a photograph (a dimension, a price chalked on) are an option where they explain.

**H19. Navigation fits the composition:** a plain bar is fine; a split or corner layout is an option for picture-led and expressive pages (`layout.md`, "Navigation").

## Cut-outs

**H20. Prefer stock shot on a seamless ground** ("on white", "studio"): clean edges, believable light.

**H21. Cut with `node "<skill>/scripts/photos.js" cutout <file>`,** then check the edge at 200% on light and dark grounds; recut or replace a haloed one. With rembg installed it uses only the `birefnet-general` model, whose licence allows commercial use.

**H22. A white-ground shot on a light page can skip the cut:** `mix-blend-mode: multiply` drops its white into the ground and keeps the real contact shadow. Only on grounds lighter than the shot's shadows.

**H23. Depth on a cut-out comes from the subject:** a soft `filter: drop-shadow()` or a contact ellipse.

## Collages

**H23a. A collage is pictures at mixed sizes with the words kept clear:** the headline and the action sit above or below it, never over a busy picture or as a column beside it. One picture dominates and one is clearly second; never an even grid from the start (it may tidy into one later: `deal.js show <id>`). The phone gets its own composition, three or four pictures recomposed, not the wide one shrunk.

## Type-led heroes

**H24. Type-led compositions need no photography:** a statement with space, the type wall, one figure set large, the letter, a marquee title.

**H25. A type-led hero still carries one specific thing:** the price, the hours, the number only this business has. Type with nothing specific is a specimen.

## Honest limits

**H26. Out of reach:** art-directed shoots, custom 3D and WebGL, scroll-scrubbed sequences without footage, illustrators. Stock video is within reach (`pictures.md`, "Video"). Say so in the report rather than fake them.

**H27. The substitutes, best first:** the best sharp stock photograph used well; a type-led first screen; the product rendered in a real state; a cut-out on a ground sampled from it; one grade across all pictures; a rendered pack where the product has no photograph (`pictures.md`); `<model-viewer>` only for a glTF the client supplies.
