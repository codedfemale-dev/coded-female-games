# The Project Floor

A fictional, browser-based AI programme and multi-agent learning game for Coded Female.

Play: https://codedfemale-dev.github.io/coded-female-games/project-floor/

## What players do

Enter a CEO name, company and programme goal. Delegate six decisions across development, marketing, customer support and operations. Watch the team walk into huddles, take seats and discuss the problem in speech bubbles. Hear the recommendation, ask about evidence, risks or alternatives, and request a revised approach before approving.

The learning lab explains roles, context, handoffs and review, with example briefs to download. Employees use DC superhero first names; the CEO is named by the player.

## Files and local use

Serve the repository with a static web server and open `project-floor/`. No installation or build is needed.

- `index.html`: game layout, CEO setup, office controls and learning lab.
- `game.js`: simulation, movement, isometric rendering and scenario rules.
- `learning.js`: player profile, simulated employee roles, conversation messages and speech bubbles.
- `review.js`: CEO questions, revision rounds and approval.
- `specialists.js`: specialist profiles, delegation fit, role-specific dialogue and CEO answers.
- `tests.cjs`: scenario, delegation, review, revision and personalisation checks.

Run `node --test project-floor/tests.cjs` from the repository root. The root test command includes this file too. Catalogue metadata lives in `legacy-games.js` and `arcade-worlds.js`; run `node generate.mjs` after editing the collection.

## Simulation and privacy

This is an authored educational simulation, not live AI. It makes no AI API calls and needs no API key. The employee agents have separate roles, context and inboxes; their conversations and decisions follow scripted rules. Outcomes and scores illustrate trade-offs, not forecasts of real company performance. Suggested checks in dialogue do not claim that real code, policies or company data were verified.

The CEO profile is stored only in the browser under `project-floor-ceo`. Game progress and conversations stay in memory and reset on reload. Example JSON briefs download locally. No analytics or external fonts are loaded. GitHub Pages handles normal hosting requests.

## Specialist representatives

The team cards show each representative’s specialism, suitable tasks and a full profile with required information, expected output, review questions and handoff boundaries. Selecting a lead updates a task-specific delegation card. Spoken contributions and CEO answers use the actual speaker’s specialism, including in revision huddles. Coordination is kept distinct from technical, editorial and policy checks. Downloaded briefs include the named specialist responsibilities. Profiles remain authored teaching roles, not independently trained models or professional credentials.
