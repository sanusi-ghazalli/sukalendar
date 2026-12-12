# Sukalendar v1.0

A lightweight, client-side multi-calendar date converter featuring a 3×3 grid emblem inspired by traditional calendar blocks, built for fast date lookup across regional and lunar/solar systems.

**Live site:** https://sanusi-ghazalli.github.io/sukalendar/

## Features

- **Gregorian Date Picker & Navigation:** Pick any date (`1000-01-01` to `2999-12-31`), step forward or backward by one day (`‹` / `›` buttons or `←` / `→` arrow keys), jump back to **Today**, or view relative day offsets (`Today`, `Tomorrow`, `Yesterday`, or `N days ago / In N days`).
- **Five Calendar Systems from One Date:**
  - **Japanese Calendar (`和暦 Gengō`):** Displays native Japanese era/date formatting alongside romaji era, year (including `Gannen` for year 1), month, day, and weekday.
  - **Malay (`Bahasa Melayu`):** Displays full Malay weekday, day, month, and year formatting (`ms-MY`).
  - **Hijri (`Takwim Hijrah`):** Calculates dates using the Umm al-Qura calendar with a `±2` day offset adjustment (`−` / `+`) to account for local moon-sighting differences.
  - **Chinese Lunar (`农历 Nónglì`):** Shows native lunar formatting plus sexagenary year name, zodiac animal, Wu Xing element, polarity (`Yang` / `Yin`), lunar month/day, and leap-month indicators where applicable.
  - **Tamil (`தமிழ் நாட்காட்டி`):** Shows Tamil solar month and day, 60-year cycle name, Thiruvalluvar year, and weekday.
- **Shareable URL State:** Automatically syncs `?date=YYYY-MM-DD` (and `?hj=` when an offset is applied) in the address bar so you can bookmark or share specific date conversions.
- **One-Tap Copy & Copy All:** Copy individual calendar outputs or copy all converted dates together with toast confirmation.
- **Light & Dark Theme + PWA Ready:** Respects system color scheme preferences with a manual toggle button, safe-area mobile insets, and `manifest.json` + icon assets for home-screen installation.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `←` | Step back one Gregorian day (when focus is outside the date input) |
| `→` | Step forward one Gregorian day (when focus is outside the date input) |

## Project Structure

- `index.html` — Main application markup, metadata, and icon/manifest links
- `css/styles.css` — Light/dark themes, responsive card layout, and accessible focus/touch styles
- `js/app.js` — Calendar conversion logic, URL query sync, keyboard shortcuts, and clipboard actions
- `manifest.json` — Web app manifest for mobile home-screen installation
- `assets/` — Brand emblem (`logo-3x3.png`) and icon sizes (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`)
- `.gitignore` — Ignores OS, editor, and temporary log files
- `LICENSE` — MIT License

## Running Locally

Because **Sukalendar v1.0** runs completely in the browser with no build step required:

1. Clone or download the repository:
   ```bash
   git clone [https://github.com/sanusi-ghazalli/sukalendar.git](https://github.com/sanusi-ghazalli/sukalendar.git)
   cd sukalendar
