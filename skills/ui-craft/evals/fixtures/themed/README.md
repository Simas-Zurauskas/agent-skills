# Tidewell Deck

Crew console for Tidewell Ferries. Static HTML and CSS, no build step: open any file in a browser.

- `DESIGN.md`: the design, its rules and its decisions. Read it before adding a screen.
- `tokens/tidewell.tokens.json` and `styles/tokens.css`: tokens (keep the two in step).
- `styles/components.css`: every component; `components.html` shows them all.
- `screens/`: shipped screens. A new screen goes here as its own HTML file, links both stylesheets, uses the
  shell from an existing screen, and gets a link in the navigation of every screen.
- `assets/`: the mark and the self-hosted fonts (OFL; licences beside the files).

All names, routes, vessels and people are invented.
