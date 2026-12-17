# Evals

Six briefs for invented businesses, used to compare builds by eye: a bakery, a sea-kayak guide, a rota app, a coastal hotel, a freight-tracking product and a vineyard. Each asks for a real page with working flows, honest proof and real stock photographs, and says "do not ask me to choose anything", so a build runs without questions.

## Run a build

1. Make an empty folder per brief and arm, for example `runs/4-bakery/argus/` and `runs/4-bakery/none/`.
2. Open an agent session in that folder (with Argus installed for the `argus` arm, without it for the other) and paste the brief's text as the first message.
3. Let it finish. Keep what it leaves: the site, `.argus/` (the run file, rounds and history) and `DESIGN.md`.

Use a fresh session per build, the same model and effort for every arm, and no other design skill installed. Run each brief more than once if you can: one run says little.

## Compare by eye

1. Capture every build the same way, from the repo root:

   ```bash
   node skills/argus/scripts/shot.js runs/4-bakery/argus/index.html --out runs/4-bakery/argus/shots --full --check
   ```

   (Point it at the dev server URL instead when the build is a framework project.)
2. Inspect the first screen at 390 and 1440, then the full page. Try the main action at both sizes.
3. Record what is clear in five seconds, what fits the business and what needs work. Include a screenshot and viewport for each finding.
4. Check the P0 and P1 findings against the actual page before counting one as a failure. Record confirmed defects separately from the visual preference.

Visual preferences are never scored automatically. The briefs are fixed so that changes to the skill can be judged against the same work.
