# Craft: the floors and the web page

Contents: **Floors** · **Space and controls** · **Motion layers and safety** · **Waiting** · **Length** · **Copy** · **Other languages** · **The web page** · **The header and the footer** · **What the web itself expects**.

An existing design system or the user overrides all of this except accessibility. Type, colour, layout and motion numbers are in `type.md`, `colour.md`, `layout.md` and `motion.md`; native app sizes in `app.md`.

## Floors

| | Pages (Persuade, Read) | Dense product UI (Operate) |
|---|---|---|
| Body text | 16px floor; 17-20px set in `type.md` | 13-14px |
| Smallest text anywhere | 12px | 12px, including inside charts |
| Text typed into a field at phone width | 16px or more | 16px or more (smaller makes iPhones zoom on focus) |
| Line height | `type.md` | about 1.4 |
| Scale | a few size roles, each a token (`type.md`) | fixed; ratio 1.125-1.2; four or five sizes |

- **Contrast** (WCAG 2.2 AA): text 4.5:1, large text (about 24px, or 19px bold) 3:1; control boundaries, focus rings and meaningful graphics 3:1. Never waived.
- **Targets**: 24x24 CSS px is the floor (inline text links exempt); 44px at phone widths (44pt iOS, 48dp Android) is the goal, and the checker reports 24-44 as roughness. 28-32px suits dense desktop pointer controls.
- Status is never shown by colour alone. Every surface uses at most two type families. Aligned numbers use tabular figures, not wide letter-spacing.
- The web keeps one colour mode unless asked; native apps and their prototypes follow the system's light and dark (`app.md`).

## Space and controls

- Product UI uses a base of 4: steps 4, 8, 12, 16, 24, 32, 48, 64; table rows 32-40px. Pages use the fluid scale in `layout.md`.
- Space inside a group is clearly smaller than between groups; more above a heading than below. Group with space first, a divider second, a box last; no card inside a card.
- **One button style and one size** for the primary action across the page, one quieter style for the rest: 40-48px tall on desktop, 44px or more at phone width, shaped by the page's shape system (`colour.md`, C12).

## Motion layers and safety

Motion is sized to the direction (`motion.md`).

| Layer | Persuade and Read | Operate |
|---|---|---|
| **Feedback**: hover, press, focus on every control | Always | Always |
| **State changes** | Immediate, animate only to explain a change | Follow the system |
| **Arrival**: the first screen assembles in sequence | Optional, under about a second | None |
| **Scroll reveals** by content type | Optional, gentle | None |
| **Scroll-linked** or a **live element** | Only for the page's one or two moments | None |
| **Ambient**: a quiet loop | At most one per screen, stopped off screen | None, unless it shows something live |

**How the layers are built**, in any framework:

- **Arrival**: first-screen elements carry an order (`--i: 0, 1, 2`) and `transition-delay: calc(var(--i) * var(--stagger-line))`, playing when the script marks the document ready.
- **Scroll reveals**: one `IntersectionObserver` per page watches each section's children (threshold about 0.15), adds a class that plays the transition, then stops observing. Observe a wrapper, animate a child: an element clipped or scaled to nothing never intersects, so it would stay shut.
- **Scroll-linked**: CSS scroll-driven animations inside `@supports (animation-timeline: view())`, the finished state elsewhere; never a scroll listener reading layout each frame.
- **Counting**: the final value is in the HTML; the count only animates toward it.

**Safety, which nothing overrides:**

- **Visible by default.** Hiding styles apply only under a class the script adds to the root once it runs (`.motion-ready .reveal:not(.is-in) { opacity: 0 }`); a failed script or hidden tab shows everything.
- **Never depend on a frame or an observer firing.** Add the hiding class inside the first frame callback; a timer about 150ms later marks the arrival done regardless, and one at about a second reveals anything the observer has not.
- **Reduced motion.** Every animation has a `prefers-reduced-motion: reduce` version that removes movement and keeps the end state; check it in script too (`matchMedia`).
- **Pause.** Anything moving by itself for more than five seconds, a looping video included, has a visible pause control or stops within five seconds.
- **Nothing flashes** more than three times a second, and **motion never delays the primary action**.
- **Scroll stays the visitor's.** No hijacked speed, no forced snapping. A sticky scene runs up to two or three screens, no taller than its steps, and stacks on phones.

## Waiting

| Wait | Show |
|---|---|
| Under about 1 second | nothing |
| A whole view, a few seconds | a skeleton matching the layout |
| One module | a spinner |
| Over 10 seconds | a progress bar and a way to cancel |

## Length

A page may be long if each section carries one message. The checker flags a page over 14 screens at 390 wide or over 16 at 320, and any section taller than about 2.5 screens at 390 (`page-length`, `section-length`). Fix by cutting words, splitting a crowded section, merging two thin related ones or turning a long list into a horizontal row, not by stripping a section's picture.

## Copy

- Buttons name the outcome ("Save changes", not "OK" or "Submit"). Errors say what happened and what to do, without blame. Undo instead of confirmation for anything reversible.
- One capitalisation rule; sentence case is the safer default.
- A headline is about six words, eight at most for a specific detail, eight to ten when a number makes the offer.

## Other languages

Translated text grows by a third or more; never size a container to the English string. Right-to-left languages mirror the layout (use start and end), but not numbers, media controls or logos. Arabic-script text needs more line height and no letter-spacing. Use a typeface that contains the script at the weights used.

## The web page

Every page answers the visitor's arriving question ("What is this, is it for me, and what do I do next?"); write it down before laying anything out.

- **Use the width.** Only running prose sits in a narrow column: a container of about 1200-1440px with side padding, backgrounds, pictures, bands and the first screen edge to edge. Look at it at 1920.
- **The action is on the first screen, sized to match the headline.** For a sign-up, the field itself sits in or beside the hero, not as a small, quiet form under a giant headline.
- **Show the thing, large**, sharp at the size shown (`pictures.md`). A section without a good picture is type-led, not padded with a weak one.
- **Mark product mock-ups.** A drawn app window or phone screen carries `data-mock` on its outer element, so the checker leaves its text out of the counts; where it is only a picture, also `role="img"` and an `aria-label`.
- **A headline that is itself a control** (a sentence with a choice inside): the heading holds the sentence as text; each choice is a real `button` or `select` with its own accessible name, and read aloud the heading still makes a sentence.
- **A form with no backend still completes.** Validate the input and show the real confirmation copy; note in a code comment and the report that it is not connected. Never post to an invented address or hand off to an email client.
- **Reading pages**: the text column is the design; set measure, line height and heading hierarchy first. Long pages show their structure and where the reader is.

## The header and the footer

The header is designed from this site; a wordmark left, three or four links and one button right is the habit to avoid.

- **Decide what it is for:** what a visitor needs at every scroll position, often only the name and the one action. A one-page site may need no links.
- **Links are the page's real sections, in the visitor's words**, in page order, only those worth jumping to: two to four, six at most. Nothing that does not exist: no "Blog" or "About" by habit, no `href="#"` (`dead-link`, `missing-anchor`).
- **One extra item: what this kind of visitor looks for first**, if the business has it: open now and the phone number, booking, the basket.
- **It belongs to the direction** in type, colour and shape. Over a picture, check the links and focus rings against the image and give them a solid ground if needed.
- **Sticky only when the page is long** and the action must stay in reach; then slim (at most about a tenth of a phone screen), covering no content and never hiding a focused element.
- **On a phone** the name and the main action stay in view. Three links or fewer are shown or dropped (only links to sections of this page), not put behind a menu. A menu button, only for more, opens and closes from the keyboard, reports `aria-expanded`, and is a 44px target. No two identical full buttons on one screen: the header shows the action once the hero's button has scrolled away, or a compact form of it.
- **The footer** sits in or under the designed ending (`flow.md`): the action again, how to reach the business, the legal minimum, and where they apply the sample-data line and credits; on a one-page site, no four-column farm of links.

## What the web itself expects

- Links look like links, buttons like buttons. Navigation is a link; an action is a button.
- A view someone would bookmark (a filter, a tab, an open item) lives in the URL, and the back button undoes navigation, never work.
- Mouse, touch and keyboard all work; nothing essential depends on hover. Reduced motion, larger text and zoom are respected.
- Space is reserved for images and late content, so the layout does not jump.
- Details of care: `::selection` in the accent; a visible `:focus-visible` ring at 3:1; `theme-color` set to the ground; an SVG favicon from the motif; a designed 404 and empty states; `@media print` without navigation and motion.
