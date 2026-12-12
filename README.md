# sukalendar
📅 Multi-calendar date converter (Gregorian, Japanese Gengō, Malay, Hijri, Chinese Lunar, and Tamil) — v1.0

# Sukalendar v1.0

A lightweight, client-side multi-calendar date converter featuring a 3×3 grid emblem inspired by traditional calendar blocks.

## Calendars Supported
- **Gregorian** input with previous/next day controls, `←` / `→` keyboard shortcuts, and URL query sync (`?date=YYYY-MM-DD`).
- **Malay (`Bahasa Melayu`)** formatted date and weekday.
- **Hijri (`Takwim Hijrah`)** using Umm al-Qura with a `±2` day adjustment control.
- **Japanese (`和暦 Gengō`)** native era/date and romaji breakdown.
- **Chinese Lunar (`农历 Nónglì`)** with sexagenary year, zodiac animal, Wu Xing element, and leap-month indicator.
- **Tamil (`தமிழ் நாட்காட்டி`)** solar month/day, 60-year cycle name, and Thiruvalluvar year.

## Project Structure
- `index.html` — Main application markup and metadata
- `css/styles.css` — Light/dark theming, responsive layout, and accessible focus states
- `js/app.js` — Date formatting, conversions, clipboard copy, URL state sync, and keyboard navigation
- `assets/` — Brand logo (`logo-3x3.png`) and mobile/PWA icons
- `manifest.json` — Web app manifest for home-screen installation
