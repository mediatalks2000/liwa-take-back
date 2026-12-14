# Liwa Take Back

A small Arabic/English web prototype for camping groups in Liwa, Al Dhafra, built for Tatweer Hackathon Edition 2 (Track 1: Environment).

**Live demo:** https://mediatalks2000.github.io/liwa-take-back/ · **Video:** https://mediatalks2000.github.io/liwa-take-back/evidence/demo.mp4 · **Evidence summary:** [EVIDENCE.md](EVIDENCE.md)

## Problem and user

Working hypothesis: when a group packs up a desert campsite, it is often unclear who checks for waste before everyone drives away. The user is the person organising a family or friends' camping trip. This hypothesis has **not** yet been validated in the field.

## What it does

1. Records group size, the waste containers brought, the role responsible for the final check (chosen from a list), minutes until departure and where the waste will go.
2. Suggests four departure steps using **fixed rules (no AI, no network, no subscription)** for the group to review.
3. Offers a five-item departure checklist with progress.
4. Saves the plan in this browser and exports a readable text plan or a JSON record.

## Run

No packages to install. Python 3 serves the files; a browser does the rest.

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Run it from this folder and open http://127.0.0.1:8766/

## Demo scenario

"Five people are leaving a campsite in Liwa in ten minutes." Set 5 people, 3 containers, a responsible role, 10 minutes and a destination; save; tick the checklist; download the readable plan and hand it to someone else. A short recording of the running app is in [evidence/demo.mp4](evidence/demo.mp4). It is an automated walkthrough, not a user test.

## Tests

```sh
node --test
```

Checked with Node 20. What has and has not been checked is listed in [TEST-EVIDENCE.md](TEST-EVIDENCE.md).

## Limits

- A ticked box is the user's own statement. It does not prove waste was removed and measures no environmental impact.
- No partnership with Tadweer or any collection service. No disposal locations are provided.
- Data stays in one browser; it does not sync.
- Prototype only; the live demo is a static page on GitHub Pages.

AI coding tools were used to help write the code and documents, as the event rules allow.
