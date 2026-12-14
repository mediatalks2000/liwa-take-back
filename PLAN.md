# Track 1 — Liwa Take Back

Status: first local prototype complete; problem hypothesis and real-world impact remain unvalidated. Prepared 4 December 2026 for Check-in 2 on 10 December.

## Problem and intended outcome

Place: Liwa, Al Dhafra, Abu Dhabi. Target group: families visiting desert campsites. Working hypothesis: a simple preparation and departure routine can help families collect and take away their own waste. We have not conducted local interviews or established that this is the dominant cause of litter.

The intended outcome is a clearer, usable take-back routine. A checked box is not proof that waste was removed. Environmental impact claims will require a separate, consented field observation protocol and credible before/after evidence.

## First work already built

- Arabic/English interface with right-to-left Arabic layout.
- A plan with group size, the containers the group chooses to bring, and a responsible role rather than a person's name.
- Five departure checks with a progress indicator.
- Local-device persistence; reset; JSON export labelled as self-report.
- Input validation and clear limits. No location collection, disposal map, external requests or official collection-service claims.

Files: `index.html`, `style.css`, `app.mjs`, `model.mjs`. Open through a local HTTP server, as described in README.md. The first vertical slice is: prepare → save → check → export.

## User test protocol

Recruit at least two actual people who organise or join family camping trips in Liwa. Access is currently unconfirmed. Explain that this is a prototype, ask permission to take anonymous notes, and do not request identifying information or location traces.

Tasks: (1) prepare a plan for a fictional four-person trip; (2) identify what equipment they would bring; (3) complete a simulated departure checklist; (4) download and explain the record. Do not represent the simulation as a real cleanup.

Record completion without help, time, incorrect interpretations, language preference and one improvement. Ask: What do you currently do with campsite waste? Which step is unnecessary or missing? What does a checked item prove? Do not lead people toward the hypothesis.

Proposed usability target, not an achieved result: both participants can save a plan and explain that the export is self-reported; no participant mistakes the page for an official collection service. Revise if either cannot complete or interpret the flow. Any real cleanup observation needs separate consent and a safe protocol; never ask participants to handle hazardous waste.

## Next implementation priorities

1. Validate terminology and checklist ordering with actual users.
2. Improve error recovery, language persistence and offline availability if users need them.
3. Add field-observation evidence only if feasible and separately labelled; do not infer kilograms, litter reduction or compliance from clicks.
4. Package a short English demonstration and reproduce test results in the assigned repository.

## Schedule and acceptance

All dates are December 2026; deadlines are 23:59 Asia/Dubai (UTC+4).

| Date | Work | Evidence required / completion criterion |
|---|---|---|
| 4 | Original first prototype and plan prepared | Runnable source; software verification log |
| 5–6 | Arrange target-user access and validate the problem | Consent and anonymous notes from actual conversations; access is not yet secured |
| 7–8 | Run early usability sessions and revise | Record task completion, confusion and changes; do not invent sessions |
| 9 | Package first work in the organiser-provided repository | Correct track repository, real commit history, English README, reproducible run steps |
| 10 | Check-in 2 | Submit plan and first work through actual dashboard fields, then verify confirmation |
| 11–14 | Complete core flow and test with at least two real target users | Test records and fixes for this track; distinguish usability from real-world impact |
| 15 | Milestone 3 | Working core plus real-user proof; organisers determine pass/fail |
| 16–18 | Fix issues, prepare demonstration and evidence | Repeatable demo; honest limitations; no fabricated impact |
| 19 | Final submission | Working MVP and required proof, after verifying the final form |

The exact Check-in 2 fields, file limits and repository URLs were not available in the dashboard inspected on 4 December. These documents are a preparation package, not proof of submission. Use the organiser-provided repository separately for each track. Source was newly written on 4 December 2026; no pre-built Moeen/NABDA code was reused. Do not backdate commits. Public deployment, real contacts and QR links are pending until the appropriate destination is known.

## Delivery risks

Participant access is the main unresolved dependency. If suitable people cannot be reached, report that honestly and narrow the scope; an agent simulation does not satisfy real-person testing. A two-person sample is formative usability evidence, not representative proof of demand or impact. This is a solo entry in two tracks, so keep both scopes small. Do not add payments, accounts, live messaging, AI inference or a backend before validating the core task. AI was used to help write code, plans and documentation and is allowed by the published event guidance.

## Update, 14 December 2026

Prototype 0.2 adds a readable export, labelled JSON, departure time and waste destination inputs, and departure steps from fixed rules. Testing with real people is still pending.
