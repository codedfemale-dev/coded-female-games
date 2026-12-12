# Coded Female learning games

Nineteen browser games together in one repository, including shared-engine learning challenges, standalone games and The Project Floor’s AI programme simulation. All content uses fictional organisations and curated feedback. No live AI service or accounts are needed.

Play the collection: https://codedfemale-dev.github.io/coded-female-games/

| Game | What you practise | Play |
| --- | --- | --- |
| Byte Rider | Timing jumps and managing boosts in a short hover-car race | [Play](https://codedfemale-dev.github.io/coded-female-games/byte-rider/) |
| Keep the Room | Six progressively harder meetings covering agenda drift, capacity, evidence, release holds and decision ownership | [Play](https://codedfemale-dev.github.io/coded-female-games/keep-the-room/) |
| The Project Floor | Multi-agent roles, context, handoffs, CEO questions, revisions and human approval in an AI programme | [Play](https://codedfemale-dev.github.io/coded-female-games/project-floor/) |
| Release Manager: Ship Happens | Team hiring, release planning, MoSCoW, RICE and consequences across six releases | [Play](https://codedfemale-dev.github.io/coded-female-games/release-manager/) |
| Product Quest | Stakeholder pitches, trade-offs and resource management in a retro RPG | [Play](https://codedfemale-dev.github.io/coded-female-games/product-quest/) |
| Access Lab | Labels, contrast, button names, focus order and error recovery | [Play](https://codedfemale-dev.github.io/coded-female-games/open-for-everyone/) |
| Ship It or Fix It | Read requirements, predict actual tests, select code repairs and keep working code | [Play](https://codedfemale-dev.github.io/coded-female-games/ship-it-or-fix-it/) |
| Agent Mission Control | Tool boundaries, human approval, budget limits, external instructions and handovers | [Play](https://codedfemale-dev.github.io/coded-female-games/agent-mission-control/) |
| Choice Matters | Clear pricing, voluntary extras, neutral choices, honest urgency and cancellation | [Play](https://codedfemale-dev.github.io/coded-female-games/choice-matters/) |
| Metric Makeover | Outcome measures, denominators, tail performance, funnels, guardrails and causation | [Play](https://codedfemale-dev.github.io/coded-female-games/metric-makeover/) |
| The Stakeholder Room | Questions, trade-offs, scope, risk, promises and shared agreements | [Play](https://codedfemale-dev.github.io/coded-female-games/the-stakeholder-room/) |
| Spot the Scam | Message judgement and scam awareness | [Play](https://codedfemale-dev.github.io/coded-female-games/spot-the-scam/) |
| AI Escape Room | Clear briefs, evidence and instruction boundaries | [Play](https://codedfemale-dev.github.io/coded-female-games/ai-escape-room/) |
| Prompt Practice | Useful prompts and scripted responses | [Play](https://codedfemale-dev.github.io/coded-female-games/prompt-practice/) |
| Hallucination Detective | Evidence checks and careful summaries | [Play](https://codedfemale-dev.github.io/coded-female-games/hallucination-detective/) |
| Sprint Survival | Priorities, delivery and team wellbeing | [Play](https://codedfemale-dev.github.io/coded-female-games/sprint-survival/) |
| Bug Bash | Developer arcade with a practice mode | [Play](https://codedfemale-dev.github.io/coded-female-games/bug-bash/) |
| First Code Playground | Beginner coding experiments | [Play](https://codedfemale-dev.github.io/coded-female-games/first-code-playground/) |
| Mission Control: First Contact | Repair, validation and delivery rehearsals | [Play](https://codedfemale-dev.github.io/coded-female-games/mission-control/) |

The six shared-engine games contain 32 challenges. The seven earlier games retain their own formats. Repair and redesign games allow retries. Code choices run real predefined JavaScript functions against the displayed test cases, without evaluating player-supplied code. Conversation and agent meters are simplified learning models; they are not measures of real people or operational readiness. Downloads include the decisions, reasoning and further reading. Each of the six shared-engine games also ends with an optional, unscored follow-up situation: compare three responses with specific feedback, inspect a worked example and write a reflection. The reflection and practice attempts are included in the readable and downloadable field notes. These reset on replay or reload; download notes to keep them. No AI grades the reflection.

## Run locally

Serve this folder with a static web server, then open `index.html` through that server. JavaScript modules require HTTP rather than opening files directly. There are no package dependencies or build requirements.

With a current Node.js runtime:

```
node generate.mjs
node --test tests.mjs learning-tests.mjs migration-tests.mjs */tests.cjs
```

`generate.mjs` updates the collection and the six shared-engine introduction pages after metadata changes. `legacy-games.js` supplies the standalone catalogue entries; their implementations stay inside their respective folders. The follow-up exercises and their guidance links live in `learning.js`. The game content lives in `data.js`, the rules in `models.js`, and the interface in `game.js`. Keep the generated HTML tracked. Update asset version strings when publishing later changes to avoid mixing browser-cached versions.

## Publication

GitHub Pages can deploy the root of the `main` branch. `.nojekyll` keeps it a plain static site. Each game is a separate directory with a direct play URL. All 18 games are stored in this repository and linked from the landing page. The seven earlier standalone repositories remain available so existing links keep working. Future collection updates should be made here. `MIGRATION.json` records the source commits used during consolidation.

## Originality and guidance

The stories, characters, examples, choices, code challenges, layouts and illustrations were written or built for Coded Female. Competitor screens, scenarios and assets were not copied. Shared educational topics and common programming constructs are used to teach practical skills. Each game links to the primary guidance behind its lessons. Originality is not a guarantee that no similar wording exists elsewhere.

Supporting sources, reviewed on 12 October 2026:

- W3C WAI tutorials and WCAG 2.2 Understanding documents for form labels, contrast, focus order, notifications and image alternatives.
- MDN JavaScript reference for sorting, filtering and strict equality.
- OWASP Top 10 for Agentic Applications 2026 for agent oversight and security.
- OECD *Dark commercial patterns* for deceptive design patterns.
- GOV.UK Service Manual for performance measurement.
- The Scrum Guide for transparency, inspection and collaboration.

Exact links appear in `data.js` and in each game’s supporting guidance panel. No source wording is used as a scenario, dialogue or puzzle.

## Accessibility and privacy

The controls use native buttons, selects and checkboxes, visible labels, focus indicators, keyboard interaction and feedback focus. Motion respects device reduced-motion preferences. Important information is provided as text, including the deliberately problematic visual examples. The six shared-engine games are untimed. Bug Bash and Release Manager offer timed arcade play and an untimed mode. This is not a full accessibility compliance claim; testing with assistive technology and people is still valuable.

No sign-up or live AI service is needed. Bug Bash saves its best score in local storage; Release Manager saves the current career in local storage and game files in a scoped offline cache; other progress resets on reload. Game processing happens in your browser. Fonts are served with the collection. GitHub Pages handles ordinary hosting requests.

The existing Coded Female Open Sans and Playfair Display font families are retained. Their supplied OFL licences are in `assets/`. No new licence is granted for the game content or brand assets by this repository.

## Further learning improvements, 14 October 2026

Six new fictional situations help learners apply a lesson beyond the original story. These add to the existing 32 challenges, without changing their scores. Worked examples cover recoverable form errors, JavaScript boundary tests, external instructions to an assistant, trial renewal copy, completion-rate calculations and negotiating an urgent request. Related-game links offer a next step.

Follow-up sources are linked alongside each worked example. Check that product copy matches the real service before reusing it. Example conversation wording is a starting point rather than a guaranteed outcome.

Further opportunities in the other games, not implemented in this pass:

- First Code Playground: guided predict, edit and check exercises with visible expected results.
- Bug Bash: a separate debugging activity that connects arcade play to reading and repairing code.
- Hallucination Detective: new evidence cases with conflicting dates or missing information.
- Spot the Scam: a follow-up exercise on reporting and verifying a suspicious request through an independent channel.
- Prompt Practice and AI Escape Room: alternative briefs with different constraints so learners practise adapting their reasoning.
- Sprint Survival: build on its recently expanded scenario packs with comparisons between replayed decisions.

## Product Quest

**[Play Product Quest in your browser →](https://codedfemale-dev.github.io/coded-female-games/product-quest/)**

The retro RPG lives in `product-quest/` with its own original pixel art, dialogue and pure game engine. Seven stakeholder battles turn an everyday spoon pitch into a small corporate adventure. See [its README](product-quest/README.md) for controls, scoring, tests and publication details. It uses the existing static Pages setup and has no external runtime dependencies.

## Release Manager: Ship Happens

The installable, offline-capable product-management web app lives in `release-manager/`, using Product Quest’s plum, lime and lavender visual language and pixel-art style. Six releases include a developer roster, per-person work queues, MoSCoW and RICE, stakeholder decisions, delayed consequences, release gates and retrospectives. It runs on the existing free GitHub Pages hosting, without a backend or paid service. See [its README](release-manager/README.md) for rules, installation, save privacy and validation.

## Arcade collection refresh, 18 October 2026

The collection homepage is now an arcade game-select screen, with original cabinet artwork, illustrated cartridges for all 15 games and six discipline filters. All game links remain available without JavaScript. The filters use native buttons, keep the selected state visible and announce the result count.

Six shared-engine learning games now have distinct visual worlds and authored mission introductions:

| Game | Style | Discipline and setting |
| --- | --- | --- |
| Ship It or Fix It | Neon grid | Pip’s patch circuit: predict JavaScript behaviour, inspect actual tests and repair code. |
| Agent Mission Control | Neon grid | Orbit control: permissions, external instructions, reviewed spending and handover. |
| Metric Makeover | Neon grid | Signal observatory: activation, retention, denominators, guardrails and investigations. |
| Access Lab | Pixel world | Common Ground: repair a community centre’s booking barriers. |
| Choice Matters | Pixel world | Loopbox: fair pricing, voluntary extras, neutral choices and an easy exit. |
| The Stakeholder Room | Pixel world | The agreement room: listen, negotiate scope, protect capacity and record commitments. |

The styling carries through introductions, active missions, choices, feedback, results and further practice. The existing 32 authored challenges, real predefined code tests, decisions, scores and field notes remain in place. The illustrated accessibility and ethical-design screens retain their original light palette and deliberate faults, so the redesign does not remove the evidence the player must inspect. The six games remain untimed. Product Quest and Release Manager retain their own standalone implementations.

`arcade-worlds.js` defines mission copy, discipline metadata and original SVG scenes. `arcade.css` adds the two visual systems over the shared base stylesheet. `arcade-hub.js` filters the catalogue entirely on-device. Update the identity map when adding a new catalogue game, and run `node generate.mjs` after changing shared introductions or landing-page markup. Generated pages stay tracked. Keep the introductory mission panel in `game.js` and `generate.mjs` consistent so replay uses the same presentation. Versioned asset URLs avoid mixing the old interface with the new one.

The scenes use original geometric artwork and the collection’s pixel-character grammar, with no external images, copied film assets, new fonts, analytics or runtime packages. Colours and geometric grids evoke the requested neon arcade style; no Tron names, logos or film artwork appear in the game UI. Motion remains modest and respects reduced-motion preferences.


## Remaining arcade worlds, 18 October 2026

The seven earlier standalone games now complete the collection’s arcade presentation. All 15 games have arcade styling, and the seven remaining cartridges now depict their own settings rather than a generic discipline image.

| Game | World | Style |
| --- | --- | --- |
| Spot the Scam | The Signal Desk: inspect incoming messages and verify requests | Neon grid |
| AI Escape Room | Loop Lab: three locks for clarity, evidence and instruction boundaries | Neon grid |
| Bug Bash | Friday Grid: clear pixel bugs, collect coffee and protect the duck | Neon grid |
| Prompt Practice | The Brief Forge: turn vague requests into useful briefs | Pixel world |
| Hallucination Detective | The Relay Archive: audit B.I.T.’s claims against source records | Pixel world |
| Sprint Survival | Team Studio: three sprints, six stories, branching consequences and browser saves | Purple and lime studio |
| First Code Playground | The Code Garden: grow HTML, CSS and JavaScript interactions | Pixel world |

`arcade-standalone.css` adds a presentation layer over each game’s local stylesheet. The original engines, scenario selection, answers, hints, downloads, scoring and save behaviour remain in their own directories. Bug Bash uses original SVG pixel targets while keeping its accessible square labels and existing practice and pause modes. Code Garden’s palette choices use bright, readable colours and dark tints; its own `style.css` still owns the `--accent` default, so the beginner remix instruction continues to work. No new external fonts, artwork, accounts or analytics are introduced.

`generate-standalone.mjs`, called by `node generate.mjs`, refreshes the marked intro, mission header and results-art regions from `arcade-worlds.js` and writes the three SVG target assets. It leaves the playable forms and game DOM IDs intact. Keep the `arcade-world` comment markers when editing standalone HTML. The catalogue, six shared-engine pages and seven standalone presentation regions can now all be regenerated with the same command.

Validation includes the repository’s existing engine, content and local-asset checks; full browser runs of Spot the Scam, AI Escape Room, Prompt Practice, Hallucination Detective and Sprint Survival; Code Garden’s greeting, palette, counter and quiz; and Bug Bash scoring and pause in practice mode. The redesign is not an accessibility conformance audit.

## Sprint Survival consolidation

Sprint Survival now has one maintained implementation at `sprint-survival/`: the complete studio game, with the arcade’s purple and lime theme. It includes six stories (22 situations), the block-built team and duck, educational explanations, branching consequences, replay and browser-local save/resume. The old standalone address redirects to the arcade game; existing browser saves use the same origin and key. All earlier arcade scenario packs are retained.

The studio opts out of generated world regions so regenerating the arcade cannot replace its design. Run the repository test script to include the studio and save compatibility checks.


## Mission Control: First Contact

A standalone alien systems adventure at `mission-control/`, linked from the arcade under Teamwork. Recover three cores to power the Curiosity’s jump home. The same alien bridge and Coded Female topics now support direct manipulation and simulation rather than classification questions or multiple-choice plans.

- Docking / Coding & Development: fit one type gate and one range gate into a validation circuit. Launch two convoys through real predefined JavaScript checks, watch which ships dock or get held and repair boundary failures. Nine circuit configurations, with zero, positive, negative, fractional, text and missing IDs. No user code is evaluated.
- Navigation / Product Management: assign two repair drones, launch 200 then 400 pilots and compare completed bookings, completion rate and request attempts. Six legal drone allocations. Fixed fictional repair rules make the consequences visible; these are not estimates of real interventions.
- Delivery / Agile & Teamwork: schedule jobs in a six-hour shift and rehearse the release. A discovered keyboard fault needs two more hours. Discuss moving the demo with Pip, protect repair/testing time and defer the optional animation. Rehearsals expose incomplete or overbooked plans without forcing overtime.

Experiments are free and recoverable. Each restored system earns a core, not a quiz score. The short debrief connects the experience to a practical tech skill, related arcade game and primary guidance. A downloadable flight log records the player’s actual trials and release plan. Progress resets on reload; no accounts, analytics or saved answers.

Use WASD/arrows and E, click consoles on the map, use named console buttons or follow the state-aware next-step prompt. Console activities support keyboard and touch; decorative animation and automatic walking respect reduced motion. Native dialogs isolate the active console. Pause, free exploration, out-of-order visits, replay and the source-guidance panel remain. This is not an accessibility conformance claim.

`engine.js` owns the actual circuit, drone and schedule rules. `panels.js` renders interactive consoles, `journey.js` provides objectives, and `app.js` connects them to the original `scene.js` bridge. Changed entry files and module imports are versioned. `content.js` holds mission copy and verified primary-source links. Original generated bridge artwork remains local as WebP with its retained prompt.

Run `node --test mission-control/tests.cjs` for all nine circuit configurations, six drone allocations, 32 post-discovery schedule/capacity combinations, real JavaScript edge cases, phase gates, retries, full campaign completion, notes and actionable journey guidance. The repository-wide test script includes these checks.


### Access Lab workshop, 3 November 2026

The Common Ground entry point now owns its five-repair workshop, leaving the shared engine in place for other games. Each choice has specific reasoning, selected previews announce updates, completed repairs unlock working demonstrations, and the checklist supports revisiting lessons. Practice bookings and reflections survive lesson revisits within the tab. Restart has a cancellable confirmation. Field notes include checked alternatives, practical checks, sources and optional reflection; partial notes can also be read or copied. No new storage, tracking or network calls.

The contrast sample deliberately contains faint text, with a readable duplicate and measured ratios. The checks introduce five ideas and do not constitute a complete audit or assistive-technology compatibility claim. Test keyboard order, errors, reflow and real user journeys before applying the examples to a service. The booking radio controls have concise names and separate date/location descriptions.

Workshop rules: `common-ground/access-lessons.js`. UI: `common-ground/access-game.js` and `common-ground/access-game.css`. Run `node --test common-ground/access-tests.cjs common-ground/tests.cjs` for workshop and booking rules. The normal root test command includes both files.


### A simpler, more playful workshop

Access Lab now pairs each completed repair with a small pixel scene: the sign lights up, the windows glow, the door opens and visitors arrive. The scene has a readable caption, uses no animation and reflects repair progress rather than an accessibility rating. A labelled Before / After button group compares the original problem with the current choice. Selecting a choice switches to After; the learner still checks whether that choice works.

Feedback leads with one explanation. Why this matters and code examples remain optional. The final booking mission tracks three optional achievements from the real local booking state: choosing a workshop, correcting a submitted email error, and confirming a booking. A clean booking completes the first and third tasks without falsely ticking error recovery. History survives lesson revisits and booking edits, clears on restart/reload and is included in field notes. The independent booking page continues to work without the mission.

New progress rules and the decorative scene are in `common-ground/playful.js`; checks are in `common-ground/playful-tests.cjs`. No new libraries, storage, tracking or network services.

### Access Lab: fifteen examples and visible change feedback

The workshop now has fifteen repair examples, including ten new topics: descriptive links, page headings, required fields, grouped radio choices, visible focus, touch targets, text reflow, persistent format instructions, status announcements and clear confirmations. The example selector reaches every repair; the map shows five examples at a time. Each new example includes three choices, specific explanations, before/after samples, a practical demonstration, implementation code and W3C guidance. Completion and exported notes count all fifteen repairs. The three optional extension challenges and practice booking remain.

Selecting a choice makes the inspection panel dark teal and adds a visible “Preview updated” label. This indicates a changed preview, including an unsuccessful proposed repair. Only checking the correct repair earns the “Repaired preview” label. Before returns to the original light presentation. The inner sample stays light to preserve the contrast lesson's measured background. Feedback also uses text and existing status announcements. Optional tab checkpoints now use version 2; version 1 checkpoints retain their five repair records and gain ten unfinished examples. Booking details and reflections remain excluded.

Relevant model checks: `node --test common-ground/tests.cjs common-ground/access-tests.cjs common-ground/playful-tests.cjs common-ground/quest-tests.cjs`.


## Choice Matters, 10 November 2026

The renamed design game now lives at `choice-matters/`. The previous `undo-the-nudge/` address redirects to it, and the previous practice-shop address redirects to `choice-matters/loopbox.html`. JavaScript preserves query strings and fragments and replaces browser history; a meta refresh and visible link provide fallbacks on this static GitHub Pages host. Canonical links point to the new addresses. Internal game identifiers and the saved-progress key stay unchanged. The title, agreed tagline, arcade card, practice-shop return link and Access Lab recommendation now use Choice Matters. Its dedicated `loopbox/studio.js` replaces the shared design UI on this page only; the five base cases in `data.js` remain available to the original shared engine and its tests.

Eight original repair cases cover total price, paid extras, decline wording, false urgency, cancellation, optional permissions, trial renewal and sponsored recommendations. Guided play offers hints immediately. The mixed casebook shuffles cases, design settings and evidence-check choices; hints become available after the first valid check. Both modes are untimed and allow retries. Specific feedback covers each setting, an original/design comparison preserves the visible evidence, and optional review prompts connect repairs to checks with real people. These prompts are authored learning exercises, not recorded user studies. No business-performance benefit is claimed.

Repair choices, attempts and review selections can optionally be kept in session storage for the tab. Saving is off by default. Unticking the option or confirming a restart removes the checkpoint; malformed checkpoints are rejected. Reflections, transfer-exercise responses and shop details are never in the checkpoint. Notes can be read, copied or downloaded during play, including actual checked settings, attempts, review feedback, a reflection and a practical checklist. The existing working subscription and cancellation demo and worked example are retained. The shop survives a visit back to the cases, but clears on refresh.

The eight cases are in `loopbox/studio-content.js`; progress, validation and text notes in `studio-model.js`; screen illustrations in `studio-preview.js`; scoped presentation in `studio.css`. Versioned imports keep the release together. No backend, analytics, accounts, external assets or new fonts are needed. Run the repository test command, which includes `loopbox/studio-tests.cjs`.

## The Project Floor

The standalone `project-floor/` game uses an isometric office to teach multi-agent collaboration. Players enter their own CEO name, company and goal, delegate six AI programme decisions, watch speech-bubble discussions and receive department reports. The CEO can question evidence, risks and alternatives, request up to three revision rounds, and review the changes before approving. Revisions replace the previous forecast and cost team capacity.

Employee roles and messages are an authored, browser-local simulation. There are no model calls, API keys, analytics or live AI charges. The CEO profile is saved under `project-floor-ceo` in local storage on this device. Programme progress is held in memory. Downloaded planning briefs are generated locally. The learning lab links to official supporting guidance and includes reusable briefing examples.

See [`project-floor/README.md`](project-floor/README.md) for the files and game checks.
