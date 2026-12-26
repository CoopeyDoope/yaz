# Yaz

A gym tracker for iPhone. Static web app, no build step, no server. All data stays on the phone.

Live at https://coopeydoope.github.io/yaz/

## Releasing a change

1. Edit the files.
2. Bump `VERSION` in `sw.js` and the `?v=` numbers in `index.html`.
3. Push to `main`. The phone picks it up on the next launch.

Keep every file in the root of the repo. The icons and offline support rely on it.

## Files

| File | What it does |
|---|---|
| `library.js` | Exercises (muscles, how-to, tips), muscle map artwork, warm-ups, Sunday workout |
| `app.js` | Plan, workouts, timer, history, progress, settings |
| `styles.css` | Look and colours |
| `sw.js` | Offline support |
| `montserrat.woff` | Display font (Montserrat, SIL Open Font License, see `OFL.txt`) |

## Data

Kept in `localStorage` under `yaz-gym-v2`. The first launch of 2.0 copies the 1.0 data across and leaves the original (`yaz-gym-v1`) as it was. Backups from 1.0 can be restored into 2.0.

Deleting the app from the Home Screen deletes its data. Use Settings, Back up first.
