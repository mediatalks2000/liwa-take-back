# Run this original first prototype

Use Python 3; no package installation is required.

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Run that command from this track folder and open http://127.0.0.1:8766/ . If port 8766 is already used by the parent project server, use port 8767 instead. Open the HTML through HTTP because the JavaScript uses modules. There is no external API, server-side storage or analytics. Source files are self-contained within this track.

See PLAN.md for scope, pending validation and delivery schedule. SUBMISSION-DRAFT.md is a prepared English narrative, not a submitted check-in. The parent directory contains the combined verification script and human-test template. Before transferring to the organiser's repository, include the relevant tests and documentation without copying another track into it.
