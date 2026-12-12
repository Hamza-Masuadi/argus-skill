# Pictures

Every picture on a page: supplied, found, generated or drawn. Every rung reaches the same finish (`composure.md`); generation is an extra, never a requirement. Operate surfaces use pictures only where they carry information (`product.md`).

## The kind of picture

**Decide it once, before the directions, in one line,** from the owner's answers, asking nothing extra: photographs for a physical subject; the product's own interface working for software; diagrams or type-led sections, and no photo search, for an invisible or abstract subject (a process, money moving, a protocol). Supplied pictures or a stated wish override this. Write it into the direction and `DESIGN.md` ("Images"): `Pictures: photographs; the subject is a working bakery`.

- **Real pictures first.** Software and anything with a screen is shown as the product itself, in HTML and CSS, in a meaningful state with realistic data, a different screen or state per section, marked `data-mock` (`craft.md`).
- **One mood photograph is allowed for software and abstract subjects,** in at most one direction of a set: a place, weather, light or material carrying a feeling the user named; not people at laptops, handshakes or 3D shapes. The product stays on the first screen in front of or beside it.
- **One register per page:** photograph-led, product-led or illustration-led; information-carrying diagrams, maps and type-led sections fit any. Never reject usable photographs because they clash with drawings: drop the drawings (`mixed-pictures`).
- **Type-led means the section's picture is its type:** a statement, a figure or a worked example set large in the page's faces, with space; not headings, paragraphs and cards.

## The ladder

The one statement of where pictures come from: each picture uses the highest rung available, and the report names it.

1. **The owner's own** photographs, video, product screens, illustrations and logo; for software, the product itself.
2. **Generated**, only when a generation tool is in this session and the owner said yes in the question message (below).
3. **Stock**, found without asking: one consistent, sharp set, the palette sampled from it.
4. **Drawn or built in code**, for what a photograph cannot show (a process, a route, a mechanism) or as a built object (a document, a ticket, a product screen, a rendered pack for a physical product with no photograph). A drawing never stands in for a photograph of something real.
5. **Type and space alone**: the statement set well, with room.

A user who says "no photos", asks for illustration or generated images, or supplies pictures gets that: the ladder is a default, not a ban.

## Finding photographs

**One batch, run once, before the directions:** three or four queries from the kit naming the thing itself ("baker scoring dough before the oven", not "warm artisan feeling"); every direction and the final page draw on it. Then stop searching. With fewer than three usable photographs, use the good ones large and set the rest type-led, not filled with drawings.

What works with no keys (checked 26 Nov 2026 on a clean machine), in order:

1. **`photos.js "<what is photographed>" --count 12`**: Openverse and Wikimedia Commons, with credits (`--best` puts Commons quality images first); strong for places, objects and nature, thin for everyday trades. StockSnap and rawpixel hits are listed to download by hand.
2. **Unsplash, chosen by hand**: open its search page (`unsplash.com/s/photos/<words>`) with any fetch or browser tool and pick by looking; `photos.js add <photo-page-url> --out <dir>` downloads and credits each, and `photos.js series <photo-or-profile-url>` pulls that photographer's set. Skip Unsplash+ and promoted listings.
3. **Pexels and Pixabay need a free key** (their pages refuse scripts with 403, so `add` fails without one): set `PEXELS_API_KEY` (pexels.com/api) or `PIXABAY_API_KEY` (pixabay.com/api/docs) and search, `add` and `series` use the API.

## Look at every image

**Open every image before planning or using it:** search results are candidates. Judge them on `photos.js sheet <dir>`, then each at its shown size (`photos.js sharp <dir> --width <px>` flags likely soft and dark ones; warnings, not verdicts). Keep only what is sharp, well lit and clear at its size, true to the subject, right for this business's age, price and customers, and of one place on one day, however apt the subject of one that is not; never trade a sharp photograph for a moodier, blurrier one. At least one picture places the visitor in the right kind of room (a dental page of tea and armchairs reads as counselling), unless the owner's bans rule that out.

## One set

- **Find the best photograph first, then pull its photographer's series**; choose every picture from one set if it has four usable ones, otherwise at most two shoots, grouped by section.
- **One light**: shared light, colour temperature, setting and distance. One shoot needs no grade; mixed shoots may take one gentle grade (`photos.js grade <dir> --look warm|cool|mono|duotone|dusk`), and pictures carrying light type take `--look dusk` (keeps the colour, lowers the light) on every picture down the page (`heroes.md`, H16b2). Mono and duotone are a style, not a mood; sepia over colour reads as an old print. No grade may leave a subject hard to read, and photographs of the product being sold are never graded.
- **One person, one role:** the same model appears twice only as the same named person.
- **The page's ground, ink and accent come from the main photograph** (`photos.js palette <file>`; `colour.md`, C2).

## Cropping and text on pictures

- **One crop family per set** (for example 3:2 wide and 4:5 tall); a grid shares one ratio. Set the focal point per image (`object-position`) and check every crop at every width.
- **Give each picture a size where its subject reads**; listings keep the subject whole.
- **Text sits on a calm area** (sky, wall, floor), on a solid band, or beside the picture; never over faces or the subject. Making it read without boxing it, and the 4.5:1 check on the actual pixels at every width: `heroes.md`, H16d, H16h.
- **Captions are small and factual**; figures drawn on the picture follow `composure.md`, "Data on the picture".

## Delivery

`photos.js deliver <dir>` writes AVIF, WebP and JPEG at 640, 1024, 1600 and 2400px, the `<picture>` markup with real sizes, and dominant-colour placeholders. The hero at or under about 250KB, others about 120KB; `--max-kb N` re-encodes, then shrinks, until every file fits. Rename freely; `deliver` carries the credits to the new name. The hero is `fetchpriority="high"`, not lazy; everything below the first screen `loading="lazy"`; every image has `width` and `height` (or an `aspect-ratio`), real alt text, and `height: auto` in CSS.

## Honesty and credits

- **Download kept files into the project, never hotlink,** and never use a picture whose licence cannot be stated. Record source, author, licence and licence address in `credits.json` (search, add and series write it; anything fetched another way, by hand) and `DESIGN.md`; credit visibly in the footer or a credits page where the licence requires it (CC BY, CC BY-SA), not as captions on the pictures.
- **A stock photograph is never presented as the client's own** premises, work, staff or customers. Without an honest photograph of their people or premises, use names without faces and hands at work, and list what the owner should supply under "Before launch". A stock photograph of a person never carries a name, role or quote, nor one of an item a claim about that item.
- **Third-party marks** (logos, plates, watermarks, recognisable people) are noted in the report and cropped where that costs nothing; whether the image may be used is the client's call.
- **Sample content, stand-in photographs and generated pictures are said once, in one footer line** ("Sample business; photographs are stand-ins"), not on items (`composure.md`).

## Generated pictures

Only with an image-generation tool in this session and a yes in the one question message (`ask.md`). Otherwise take the next rung and say in one line of the report that generation was available.

- **A yes covers the set.** Write one art-direction brief from the direction and generate the set without asking per image; when the tool reports cost, state the expected total first.
- **The brief**: the subject from the kit; the light (one source, time of day); palette words from the tokens; the composition with a named empty area for the text ("calm sky across the upper left third"); the slot's aspect ratio; what must not appear. One look across the set: the same light and palette words, and a reference image or fixed seed where the tool allows.
- **Never generated:** staff, customers, faces beside reviews, certificates, awards, the product or results presented as real, food the business does not make, or a real place claimed as the client's premises; no real person's likeness, no logos, no text inside an image (set it in HTML).
- **Discard** waxy skin or food, nonsense lettering, too-even light, impossible reflections, hands, and anything off the set.
- **Record each one** in `credits.json` (source "generated", the tool, the prompt) and `DESIGN.md`, as a stand-in to replace.

## Drawing in code

A line drawing that carries information (contour rings, a map outline, a cross-section) follows `composure.md`: one stroke weight, the palette's ink, small labels. SVG by default, canvas for fields of many small things, CSS for surfaces, light and pattern. Meaningful drawings have an accessible name (`role="img"` and `aria-label`), decorative ones are hidden; check each at 320 and recompose rather than shrink. Building and animating them: `bespoke.md`.

## Video (optional)

A muted loop can open a page where being there is the offer (places, hospitality, food, travel, fitness, events) and movement says it better than a still: water, steam, light through leaves. Never a soft, shaky or fast-cut clip.

- **Finding**: `photos.js video "<words>"` lists free-licence clips (Mixkit's Free licence and Wikimedia Commons without a key; Pexels and Pixabay with a key); `photos.js video get <page-url> --out media/` downloads one under the 4 MB budget and writes its credit. With ffmpeg, `photos.js loop <clip> --seconds 10` writes the 1080 WebM and MP4, a 720 MP4 for phones and a poster; `photos.js poster <clip>` takes the poster frame. Without ffmpeg, use the file as it is if within budget, or its poster as a still.
- **Choosing**: slow, steady footage, one action, no cuts; a calm area for the headline throughout; six to fifteen seconds looping without a visible jump.
- **Markup**: `<video autoplay muted loop playsinline aria-hidden="true" poster="...">` with WebM then MP4 sources; a visible pause button outside it; under reduced motion or saved data, pause it and keep the poster. Nothing waits for it: the headline and action show on the first frame. The checker reports `hero-video` and `video-heavy`.
