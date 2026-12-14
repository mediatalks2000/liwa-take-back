# Test evidence

## Automated tests, 14 December 2026

Command: `node --test` (Node v20.20.2). Synthetic inputs.

```
ok 1 - rejects values outside the limits
ok 2 - accepts a plan saved by version 0.1
ok 3 - counts each checklist item once
ok 4 - departure steps cover the whole time without gaps
ok 5 - JSON record is understandable without the app
ok 6 - readable record works in English and Arabic
ok 7 - steps stay sensible for one person and for more areas than containers
ok 8 - the responsible role is written out in the chosen language
# tests 8
# pass 8
# fail 0
```

## Browser checks run by the development assistant, 14 December 2026

| Check | Result |
|---|---|
| Save plan and checklist, reload, values restored | Pass |
| Reset returns defaults, including Arabic role text | Pass |
| Unfinished edit (empty role) does not overwrite the saved plan or ticks | Pass |
| Readable text and JSON exports generated with matching values | Pass (file content read in the browser; save dialog not exercised) |
| Invalid minutes (3) blocks export with a message | Pass |
| Arabic right-to-left layout and Arabic steps | Pass |
| 375 px wide emulated phone, no sideways scrolling | Pass |

## Two people tried version 0.2, 14 December 2026

The participant reported that two people tried the prototype and provided the two readable plans they exported (Arabic, 12:38 and 12:43 UTC). Both plans had all five checklist items ticked, which is a self-report. Observed in the files:

- The responsible-role field was free text. One plan showed only a number ("2") as the person responsible. The other showed a personal name although the form asked for a role. The name is not reproduced here.

Change made in version 0.3: the field is now a list of four roles, written out in the language of the export. Checked with the automated tests and in a browser with synthetic data. **No person has retried it yet.**

Version 0.3 also has a new desert-camp look (logo, colours and an AI-generated camp image), made after these trials. Checked in a browser at desktop width and a 375 px emulated phone, in English and Arabic: no sideways scrolling, no console errors.

Not recorded for these two trials: whether each was a simulation or a field use, whether help was given, and the time taken.

## Live site check, 14 December 2026

On https://mediatalks2000.github.io/liwa-take-back/ from a browser tab not signed in to GitHub: save, readable export content, four departure steps and Arabic right-to-left worked, and the demo video reported 56 seconds. Synthetic inputs.

## Not yet done

- A retest of version 0.3 by a person.
- Physical phone, offline use, and screen-reader testing.
- Field observation at a campsite.
