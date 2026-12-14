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
# tests 7
# pass 7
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

## Live site check, 14 December 2026

On https://mediatalks2000.github.io/liwa-take-back/ from a browser tab not signed in to GitHub: save, readable export content, four departure steps and Arabic right-to-left worked, and the demo video reported 56 seconds. Synthetic inputs.

## Not yet done

- **Testing with real people: none so far.**
- Physical phone, offline use, and screen-reader testing.
- Field observation at a campsite.
