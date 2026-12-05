# Musi Website (`musi-web`)

Static landing page and privacy policy for **Musi** — a native macOS 15.5+ Liquid Glass menu-bar music controller for Apple Music and Spotify ([github.com/mythreyen/musi](https://github.com/mythreyen/musi)).

## Preview Locally

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html` — Main product showcase with an interactive macOS menu-bar player, docked LRC lyrics, native screenshots, interactive Settings window, controls breakdown, and v1.4.0 download links.
- `privacy.html` — Dedicated privacy policy page matching `Musi/PRIVACY.md`.
- `assets/css/style.css` — Design system and Liquid Glass component styles.
- `assets/js/app.js` — Interactive player state machine, track switching, lyric syncing/seeking, Settings synchronization, and keyboard shortcut triggers.
- `assets/fonts/` — Self-hosted Inter font files.
- `assets/images/` — App icon, album artwork, OG banner, and native macOS product captures.
