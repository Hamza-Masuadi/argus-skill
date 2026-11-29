# Heroes

Contents: **Choosing a composition** · **Picture and type** · **Full-bleed openings** · **On the first screen** · **Cut-outs** · **Type-led heroes** · **Honest limits**.

The first screen's composition. What every first screen must do, and the bar, are in `first-screen.md`. Compositions are data: `node "<skill>/scripts/deal.js" directions ...` deals one per direction, fitted to its kind; `deal.js show <id>` gives build notes, fit and failure; `deal.js list heroes --tag minimal|picture-led|expressive` lists the ones for a kind.

There is no single strong hero. A quiet headline with generous space and one sharp photograph, a full-screen photograph with the headline on its calm area, and a width-filling line of type with something live are all strong when they suit the business and are carried out well. What makes any of them weak is the same: unclear, crowded, a poor picture, or things colliding.

## Choosing a composition

**H7. Start from the dealt composition and check it against what leads**, what pictures exist (`pictures.md`) and the direction's kind. Swap it for a reason (it fights the pictures you have, the taste, or the idea), taking the replacement from `deal.js list heroes --tag <kind>`. Why: the deal keeps you off habit; it is not a rule.

**H8. Each direction in a set uses a different composition.** Why: one arrangement in three paints is one direction.

**H9. Fit the composition to the kind.** Minimal: a headline at a comfortable display size with space around it, the action, one proof line if the owner gave one, and one sharp picture or none (`quiet-statement`, `letter`, `ruled-offer`, `trade-board`, `plain-object`, `centred-frame`, `drawn-subject`, `headline-then-photo`, `quiet-field`, `contact-sheet`). Picture-led: the photograph or the product as large as it stays sharp, type quiet on its calm area or beside it (`photo-with-headline`, `picture-title-centred`, `picture-name-foot`, `artwork-whole`, `photo-caption-bar`, `full-bleed-corners`, `full-bleed-video`, `window-video`, `contact-sheet`, `photo-then-label`, `frame-to-bleed`, `centred-frame`). Expressive: type at scale, a cut-out, a working object or a drawn world, with something live. Why: each kind has its own way to be strong.

## Picture and type

**H11. A side-by-side first screen** (text in one column beside a picture, device or drawing: `calm-split`, `split-device-straddle`, `split-colour-fields`, `stacked-cards`, `sticky-index`) **is never dealt or swapped to unless the owner asked for one or the first screen must hold a form or tool beside the headline** (`deal.js --allow side-by-side`, or `--needs form-in-hero`; then one direction at most). That is the owner's standing preference for this skill's default: it is the arrangement every generated page falls into. **Words standing as a column in one half of a full-bleed picture are the same arrangement** and count the same; over a full picture the words go across it, low on it as a short cover line, or above or below it. The checker reports it (`hero-split`). When asked for, it fails if the photograph is weak or small, or the column is crowded. Why: clear has more than one shape.

**H12. A photograph, a muted loop or one piece of artwork filling the whole first screen, with the words set on it,** is the opening owners pick most, and with photographs to show the picture-led direction is dealt one. The headline and action sit on the image itself, never over the subject (H16a-H16h). Why: on photo-led pages the picture sells.

**H13. Type crossing a picture is one option, for an expressive direction,** when the picture has a calm area or a cut-out subject and every word still reads. Build it as a stack (`grid-area: 1 / 1` with `z-index`), check the contrast on the pixels, and recompose at 390. Why: done well it has depth; done carelessly it collides.

**H14. Match the ground to the photograph** when they meet: sample its white or wall as `--c-ground` (`colour.md`). Why: picture and page then share one plane.

**H15. One picture treatment per page**, carried by every picture (`pictures.md`, "One set"). Why: mixed treatments look like two sites.

**H16. Crop for the subject:** keep it whole when the visitor needs to see it (a product, a room, a face); crop at an edge only when it adds scale and loses nothing the visitor needs. Why: a crop is for the picture, not a rule.

## Full-bleed openings

A photograph, a muted loop or one piece of artwork filling the first screen is one of the strongest openings there is. Left alone, a builder avoids it: it puts the words in a bar under the picture, a panel on it or a column beside it, because that is the safe way past the rules on faces and contrast. That is segmenting, and it turns the opening into a banner. Done as below, the whole screen stays one image.

**H16a. Use it where being there is the offer:** places, hotels and hospitality, food and drink, travel and the outdoors, fitness, fashion, events, venues. Not for software (the product working is the picture), not for a service where a photograph adds nothing (accountancy, legal, insurance), and never with a weak picture: then a split or type-led opening is better. Why: the picture must carry the sale on its own.

**H16b2. One tone.** The pictures that carry type best are dark or of one tone: dusk, night, overcast, low interior light, or graded that way (darker, less saturated, one colour cast taken from the subject), and every picture down the page gets the same grade. A bright midday picture with many colours fights the words. When pictures are being made or chosen for this page, ask for that light first.

**H16b. Choose the picture for its calm area** as much as its subject: sky, a wall, water, a table top, an out-of-focus foreground, a third of the frame where nothing happens. No calm area, no text on it: put the words on a solid band below or beside. Why: the picture decides where the words can go.

**H16c. Make the calm area work:** crop with `object-fit: cover` and move the focal point with `object-position` per width (`--focus: 30% 60%` at 1440, another at 390) so the subject stays whole and the calm third stays under the text. Why: the crop that works wide often puts the headline on a face when narrow.

**H16d. Make the words read without boxing them.** In order: a real calm area; a picture chosen for its light (dusk, overcast, low interior light), which carries white type on its own; an even grade of the whole picture (darker and a little less saturated, or lighter for dark type), light enough that its detail and colour survive; a soft gradient on the text's side. Check 4.5:1 on the actual pixels at every width. Never a black sheet that turns the picture to mud, and never text over a face. Why: one graded picture still reads as a picture; a boxed one reads as a banner.

**H16e. One type decision, pushed.** Ten words at most, in two or three lines. Either the headline is the event (it spans 70% of the screen's width or more, light or regular in weight) or the picture is, and the headline is deliberately small and exact on it (a third of the width or less, medium weight or heavier). Decide which and go all the way; the timid middle is what a template does. Why: size carries legibility on a picture, and a small bold headline looks afraid of it.

**H16f. The action is visible on the first frame**, at 390 as at 1440; on a phone, a full-height picture may give way to the picture above and the words and action on the ground below (`photo-then-label`). Why: a poster with no way in is a dead end.

**H16g. What follows keeps the opening's light:** the next section continues its palette (sampled from the picture), its type and its calm, with one more picture within the next screen or two; never a jump to a stock card grid. Why: otherwise the page reads as a poster stuck on a template.

**H16h. Nothing segments the screen, and little is on it.** No solid bar along the foot, no panel or card over the picture, no column beside it, no row of badges or facts laid across it; the header is transparent on the picture. The whole screen holds the name, three or four links at most, one action, the headline and at most one short line. The second button, the price note, the reassurance line, the rating and the supporting facts go in the first section below. A bar under the picture (`photo-caption-bar`) is for a picture with no calm area that cannot be graded, and you say so in the record. Why: every box added to hold words shrinks the picture and tells the visitor it was not trusted.

**H16i. Artwork instead of a photograph** (`artwork-whole`): when the business has no photograph worth a whole screen and artwork can be made (drawn, rendered, or generated where the tool can), one scene in one style fills the screen the same way, composed with an empty region for the words. Look at it hard before using it: mixed styles, mush lettering and odd hands are a fail. Why: a made image belongs to this business; a stock one does not.

Video openings follow the same rules, plus `pictures.md`, "Video".

## On the first screen

**H18. An interaction, when the direction has one, lives where it means something:** on the picture or the product, or as the working form; never as a widget pasted beside an unrelated photograph. Annotations on a photograph (a dimension, a price chalked on) are an option where they explain. Why: it should read as one thing.

**H19. Navigation fits the composition:** a plain bar is fine; a split or corner layout is an option for picture-led and expressive pages (`layout.md`, "Navigation"). Why: the header serves the page.

## Cut-outs

**H20. Prefer stock shot on a seamless ground** ("on white", "studio"). Why: clean edges and believable light.

**H21. Cut with `node "<skill>/scripts/photos.js" cutout <file>`,** then check the edge at 200% on light and dark grounds; recut or replace a haloed one. With rembg installed it uses only the `birefnet-general` model, whose licence allows commercial use. Why: halos give a cut-out away at once.

**H22. A white-ground shot on a light page can skip the cut:** `mix-blend-mode: multiply` drops its white into the ground. Use it only on grounds lighter than the shot's shadows. Why: it keeps the real contact shadow.

**H23. Depth on a cut-out comes from the subject:** a soft `filter: drop-shadow()` or a contact ellipse. Why: it stands on the ground.

## Type-led heroes

**H24. Type-led compositions need no photography:** a statement with space, the type wall, one figure set large, the letter, a marquee title. Why: with no good pictures, type and space make an honest, strong first screen.

**H25. A type-led hero still carries one specific thing:** the price, the hours, the number only this business has. Why: type with nothing specific is a specimen.

## Honest limits

**H26. Out of reach:** art-directed shoots, custom 3D and WebGL, scroll-scrubbed sequences without footage, illustrators. Stock video is within reach (`pictures.md`, "Video"). Say so in the report rather than fake them. Why: a fake looks cheaper than an honest substitute.

**H27. The substitutes, best first:** the best sharp stock photograph used well; a type-led first screen; the product rendered in a real state; a cut-out on a ground sampled from it; one grade across all pictures; a rendered pack where the product has no photograph (`pictures.md`); `<model-viewer>` only for a glTF the client supplies. Why: each reads as made.
