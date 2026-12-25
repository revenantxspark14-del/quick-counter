# eFootball Stats Tracker (offline Android APK)

Repo layout (only two things needed):
- `.github/workflows/build.yml`
- one project zip in the repo root (e.g. `efootball-apk.zip`)

To update the app: upload a new zip to the repo root and commit. GitHub Actions unzips it and
builds the APK. Download it from Actions -> latest run -> **eFootball-Stats-APK**.

The web app lives in `www/`. Everything is bundled inside the APK; nothing is loaded from the internet.

## Lineups, formations and subs
- Live Match tab: **Formation & squad** sets the formation, the 11 on the pitch and the 12 on the bench. Tap a spot, then **XI** on a player; drag spots to move them. It is saved as the default for every new match.
- Tap a player's name in Live Match to **sub out** (minute + replacement) or **sub on**.
- Leaderboard → Match history → open a match to see it as a pitch with goals, assists and subs.

## Game plans and Change Team
- Live Match -> **Formation & squad** -> **Game plan** chips: make as many plans as you like (**+ New** copies what you see), **Rename plan**, **Delete plan**. Each plan has its own formation, XI, bench and spot positions. **Save** saves the plan you are editing and selects it.
- Before a match, the small dropdown under the Start bar picks the plan for that match (default **Game Plan 1**).
- **Change Team?** (before Start) edits the lineup for that one match only. Your plans stay untouched; **Reset** drops the change. The match tag shows "(edited)".

## Player photos and Man of the Match
- Players tab → **Photo** on a player picks an image from the phone gallery (drag and zoom to crop it). It shows on the pitch in Live Match, the lineup editor and match history. **✕** removes it. Photos are included in Export JSON backups.
- After **Finish** a match, a **Man of the Match** sheet opens (skip it if you like). You can set or change it later from Leaderboard → Match history → open the match. If the match counted toward a tournament, its MOTM stat updates too.

- Match history → open a match → **Delete match** removes its career and tournament stats.
- Stats tab → **Copy to Sheets** under the table (per tournament or All).
- Signing: every build uses `signing/debug.keystore`. Never delete or replace that file, or updates will need an uninstall.

## Player ratings (after the match)
- Leaderboard -> Match history -> open a match -> **Player ratings** (only completed matches). Paste two rows: names, then ratings in the same order (e.g. `Doue Yamal Olmo` / `8.4 8.5 8.5`). Several pairs of rows are fine; saving again merges and overwrites the same player.
- Default colours (Sofascore style): below 6 red, 6.0-6.9 orange, 7.0-8.9 green, 9.0+ deeper green, Man of the Match blue with a black star after the number. All of it can be changed (see Customize look).
- Players who came on are listed first on the bench, in the order they came on.

## Customize look (Players tab -> Customize look, or Match history -> open a match -> Look)
- Live preview stays pinned at the top while you change options. Everything applies to the match-history pitch and the lineup editor. Settings are saved on the phone and included in Export JSON backups.
- **Default** = the reference screenshot: flat dark pitch with faint lines (centre arc top, penalty box bottom), green pill ratings with dark text, blue Man of the Match pill with a black star after the number, goal/assist badges bottom right/left, red substitution arrow top left with the minute above.
- **Pitch:** 16 backgrounds (dark, black, graphite, carbon, navy, midnight, classic green, bright grass, forest, chalkboard, tactics board, blueprint, ocean, purple, crimson, black and gold, sunset), your own colour, or your own image (with darkening); line layout (reference / box only / full pitch / none), line weight, frame, edge shade.
- **Rating badge:** 6 shapes (pill, rounded, square, circle, leaf, ticket), 6 types (solid, gradient, soft, outline, neon, dark), 7 colour palettes plus custom per-band colours, 4 sizes, 5 positions (top right/left/centre, bottom, under the name).
- **Man of the Match:** star position (after/before the number, badge on top, none), star symbol and colour, highlight ring/glow around the player.
- **Player token:** shape, size, outline, colour (for players without a photo).
- **Names & badges:** number + name / name / surname / initials / hidden, name size, background plate, colour, goal/assist badge style, substitution display.
- Players tab: each player has **Shirt no.** and **C** (captain) buttons. Both are saved with the match when it finishes, so old matches keep their numbers.
- **Rename a match:** Match history -> the pencil next to a match, or open the match -> Rename. Leave the name empty to go back to "Match #n".

- **Extra time:** tick "Extra time" in Live Match (saved with the match when you Finish) or on any match page. Played minutes for subs count to 120 instead of 90, and the history list shows an ET tag.

## Reset, season archive and storage
- **Reset leaderboard** zeroes the leaderboard only. Match history is never deleted by it.
- Stats -> All -> **Archive tournaments**: select, name the season, archive. Archived seasons leave Stats totals; open them under **Archive**, rename or restore.
- Data is kept in the app database and a file in app storage. A copy goes to `Documents/eFootballStats/` (Android 11+). After a reinstall, use Players -> Import JSON and pick that file.
