# Product UI: dashboards, tools, admin and app screens

Contents: the core, read every time (the user's questions, directions, dense scale, numbers, sample data, controls and structure, states to capture, narrow screens, motion and pictures); then, only when the screen has it: **Making the directions** (new work with an open look), **Charts**, **Tables**, **Settings and account pages**.

For Operate surfaces: screens people work in, often daily, having already chosen the product. Most landing-page guidance is wrong here: no big move, nothing "alive", no argument, no oversized headings or hero spacing. Quality is clarity, density, accuracy and controls that behave.

On a native app, read `app.md` with this file and take from here only the user's questions, numbers and sample data; dense scale, tables and URLs are for desktop tools.

## Start from the user's questions

Write down the two or three questions this person opens the screen to answer, in their words, and let those order the screen. For most dashboards:

1. **Is everything all right?** The few numbers that say so, each with a comparison.
2. **What needs me?** Exceptions to act on, as a list that leads somewhere.
3. **What changed, and why?** Trends and breakdowns.
4. **Let me look something up.** The table.

The first screenful answers the first two without scrolling. A wall of equal tiles answers none.

## Directions for a working screen

New Operate work with an open look gets the questions and the choosing page like any new work: open **Making the directions** below. When extending a product, `extend.md` governs and the existing screens are the direction. When the user has fixed the look, skip the roughs and write the direction block (in that section) from what they gave.

Character comes from structure, density and how the main figure is presented, not decoration. One distinctive idea is plenty.

## Dense scale

Density is a feature for daily users. Use the dense column of `craft.md`, "Floors": 13-14px body, 12px minimum (chart labels too), 32-40px table rows, 28-32px desktop controls, 44px targets at phone widths. Small grey text on a tinted panel is the usual contrast failure at these sizes.

## Numbers

- Every figure has a comparison: previous period, target, or the same period last year.
- State the period and whether it is complete; mark a partial day or month compared with a full one.
- Right-align numbers in columns, tabular figures, the same decimal places down a column, units once in the header.
- Show change with a sign and a word or arrow as well as colour, minding which direction is good: churn going up is bad.
- Abbreviate consistently (12.4k, 1.2M), with the exact value on hover or in the table.

## Sample data

Numbers that do not add up look fake at once.

- Reconcile: parts sum to totals, the table agrees with the headline figures or is labelled as a sample of them, trends match the current value.
- Irregular, plausible values (12,847, not 12,000; 4.3%, not 5%) and realistic variety in names, dates and states.
- Include awkward cases: a long name, a zero, a negative, a missing value, a failed payment.
- The one footer line saying it is sample data is enough; labels beside each figure read as leaked placeholders.

## Controls and structure

- **Frame first.** Before any content, pick the shell (top bar, side navigation, master and detail, a single sheet) and give each region a width budget and a policy. Starting points, not rules: side navigation 220-280px, a filter rail 220-260px, a detail panel 340-420px. Each region either **fills** (tables, boards, charts take all the room) or is **capped** (text and forms near 640px, mixed content near 960px), and each says how it holds many items: rows, or a grid of cards. Dense data is rows; a card around every item is the drift to avoid.
- Standard controls for standard jobs: originality in a date range picker is a cost to the user.
- One primary action per screen at most; many dashboards have none.
- Navigation stays in one place and shows where you are.
- Things that need attention are links to where they can be dealt with, or filter the table to them.
- Prefer inline editing, expandable rows and side panels to modal dialogs.
- Keyboard: everything reachable by Tab, and shortcuts for frequent actions if the tool is used all day.

## States to capture

A product screen is not checked until seen in each state it can be in:

- **Loading**, and what stays on screen meanwhile.
- **Empty**: no data yet, with the first action offered.
- **Error**: the request failed; what is said and how to retry.
- **Populated**: the normal case.
- **Edge data**: a 200-character name, a zero, a negative, a seven-digit number, one row, a thousand rows.

A state the build cannot reach is said in the report, not assumed to work.

## Narrow screens

Decide how far the phone layout goes from who uses it: a daily laptop tool needs a phone view for a quick check (key figures, exceptions, a simplified table), not every chart reflowed. Say in the report which you built. What is shown must still be correct and usable.

## Motion and pictures

Only sober motion: hover, press and focus that feel physical, and state changes animated between values (a row added, a total updating, a panel opening) so the eye can follow. No arrival, scroll reveals, scroll-linked effects or ambient loops; nothing loops unless it shows something live. Good loading, empty and error states matter more.

A picture must carry information (a chart, a map, a product photograph in a listing, an empty-state illustration that says what goes there); no decorative illustration, and no picture per section.

## Look up when the screen has it

Open only the sections below that match what this screen has.

### Making the directions

**A rough** is the main working screen, or the flow's first screen, at real density with real sample data: no hero or headline pitch, static, no working logic, one quick look at the width it is used at (the loop is for the chosen direction). A phone-first app's roughs are built and compared at phone width: the choosing page's Phone setting, `roughs/index.html#phone`.

**Directions differ** at once in layout structure (table-first, lanes or a board, master and detail, a stepped flow, a single dense sheet), density (how much fits on one screen, how much is a click away), and colour and type (different neutrals and accent, a different family with tabular figures). Every one stays fit for all-day use (restrained colour, legibility, the dense scale) and is one you would pick; none trades usability for novelty. A rough sharing three features with the dashboard default (four figure cards with sparklines, a large chart, a table, every block in the same rounded card) or the dark developer tool goes back to its idea, not to a new coat of paint.

**The steps**, as for pages (`directions.md`), with these changes:

1. Write the kit (`ideas.md`) from the work itself: the documents, marks and words users already work with (a job card, a dispatch board's status words), and build each candidate's character on one named item. For a tool the kinds are a minimal one, one led by the product's own figures, one more expressive; three by default.
2. Deal with `deal.js directions --tone calm` (unless the brief is loud) and take each direction's pairing, shape and ground, not the dealt heroes and sections. A serif is for the product's name and large figures at most, sans for the data, because serif-led editorial type tires in dense screens.
3. Show the owner the choosing page and **stop until they pick**. Look at every rough yourself first and recommend one, not for novelty, asking in order: which answers their questions and makes the main action obvious fastest; which is built from the users' own work; which still works at full density and on screens not yet drawn. A dark ground needs a written reason from when the screen is used (a night shift, a control room).

**The direction block**, for the chosen one, recorded in `DESIGN.md` beside the answers with the directions not chosen, and after the loop what was built:

```
Thesis:    who opens this, how often, and the questions they bring
Layout:    the layout structure, with the main screen's regions named
Kit:       the item from the users' own work the character is built on
Character: the one thing that makes it this product's screen and not a template
           (a way of presenting the key figure, a distinctive structure, a voice)
Palette:   neutrals, one accent, status colours, a categorical set for data
Type:      one family with tabular figures; sizes for the dense scale above
Refuses:   two or three things it will not do
```

### Charts

- Choose by the question: change over time is a line; parts of a whole over time a stacked area or bar; comparing categories a sorted bar; a single ratio a number, not a gauge or a pie.
- Label directly where possible instead of a legend; few ticks, units stated.
- Bar axes start at zero. Line charts may zoom, with the range shown.
- Colour by meaning: one hue for one series; a small categorical set for distinct series, used the same way across the screen; a single-hue ramp for ordered values (a heat map). Never red and green alone.
- A hover or focus readout with exact values, a text summary for screen readers, a sensible no-data state.
- Check for colliding or clipped labels at every width yourself; the checker cannot see inside drawn charts.
- Remove gridlines, borders and effects that carry no information.

### Tables

A filterable table is a small application; a fine first screen over a table nobody can use has failed. It needs:

- Header cells, so a screen reader can name each value's column.
- Sorting on the columns people sort by, with the current sort shown.
- Search and filters whose state is always visible and removable, with a result count.
- A "no results" state that names the filter and offers to clear it, distinct from "no data yet".
- Paging or virtual scrolling with the total shown; the header stays visible on scroll.
- The identifying column always visible; less important columns hidden first on narrow screens, with no text referring to a hidden column.
- Text cut off with an ellipsis has a way to read it whole: a title, a tooltip or an expanded row.
- Row actions in a consistent place; bulk selection only if there is something to do in bulk.
- Filter, sort and page in the URL, so a view survives a reload, can be bookmarked and the back button works.
- Status as a word with a dot or icon, never colour alone.

### Settings and account pages

Forms and facts, not dashboards; the chart and comparison rules do not apply.

- Current state first, plainly (plan, cost, renewal date, what is on file), then the controls that change it.
- Group by what the user thinks of as one thing (plan, payment, people, danger), each with its own heading and save.
- Edit in place: a row turns into a small form with Save and Cancel beside it; say what changed once saved, as visible text beside it, not only a screen-reader announcement.
- Destructive actions sit apart, at the end, in the danger style. Before confirming, state what is lost, what is kept, the date it takes effect and whether it can be undone. Offer the way back afterwards if there is one.
- Money is exact: currency, tax shown separately, the next charge and its date. After a change, every dependent figure is recalculated or removed; a sum that no longer adds up is worse than none.
- A change stays made: after a reload the page shows the new state, even in a demo with no server (use the browser's storage). If something truly is not saved, say so beside every control it applies to.
- History (invoices, activity) follows the table rules.
