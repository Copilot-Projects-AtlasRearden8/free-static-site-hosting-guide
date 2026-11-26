# Project status

## Built

- A responsive, accessible static landing page comparing GitHub Pages and Cloudflare Pages.
- Four beginner-oriented Markdown guides covering host selection, setup on both platforms, custom domains, DNS, maintenance, troubleshooting, and static-hosting boundaries.
- An MIT license and a README with copy-paste local run and test commands.
- Offline Node.js tests for guide count and length, local Markdown/HTML file links, and local page anchors.

## Run

From this folder, run `python3 -m http.server 8000` and open <http://localhost:8000>. Stop the server with `Ctrl+C`.

Run offline checks with `npm test`. No package installation is required.

## Verification

- `npm test`: passed, 3 tests.
- Guide length: 6,226 words across four Markdown documents.
- Local smoke test: homepage, stylesheet, and Markdown guide served successfully over HTTP.
- Local link/anchor checks passed.
- No TODO, FIXME, or placeholder text found.

## Known gaps

- No live deployment, DNS configuration, custom-domain purchase, or external provider account was created.
- Provider plan details and dashboard labels can change; confirm current eligibility, limits, and setup instructions in the official documentation linked from the guides before relying on them.
