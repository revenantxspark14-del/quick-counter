# eFootball Stats Tracker (offline Android APK)

Repo layout (only two things needed):
- `.github/workflows/build.yml`
- one project zip in the repo root (e.g. `efootball-apk.zip`)

To update the app: upload a new zip to the repo root and commit. GitHub Actions unzips it and
builds the APK. Download it from Actions -> latest run -> **eFootball-Stats-APK**.

The web app lives in `www/`. Everything is bundled inside the APK; nothing is loaded from the internet.

## Lineups, formations and subs
- Live Match tab: **Formation & squad** sets the formation, the 11 on the pitch and the 13 on the bench. Tap a spot, then **XI** on a player; drag spots to move them. It is saved as the default for every new match.
- Tap a player's name in Live Match to **sub out** (minute + replacement) or **sub on**.
- Leaderboard → Match history → open a match to see it as a pitch with goals, assists and subs.
