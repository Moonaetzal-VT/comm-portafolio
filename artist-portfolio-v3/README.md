# Artist Portfolio — Moodboard Edition (Vanilla JS)

A multi-page artist portfolio and commission hub, built with HTML, CSS, and vanilla JavaScript ES modules.

## Run locally
From this directory, run `python -m http.server 8000`, then open `http://localhost:8000`. Do not open pages directly with `file://`; JSON fetch and ES modules need an HTTP server.

## Pages
- `index.html` — Home Menu
- `services-page/index.html` — Services and pricing
- `tos/index.html` — Terms of Service
- `commission-form/index.html` — Commission request form
- `commission-queue/index.html` — Public Kanban queue and admin-view demonstration

## Visual system
Palette preserved from the supplied moodboard:
- Carmine `#A61C29`
- Orange `#F1913D`
- Green `#3BA171`
- Purple `#3A2D58`
- Blue `#3368AA`

Warm cream/paper is used as a neutral canvas. Moodboard-inspired details include framed dark panels, ornamental dividers, two-column pastel TOS sheets, an image-led commission form, and a five-column Kanban queue.

## Fonts supplied
- `assets/fonts/Mezcal.otf` — loaded as the decorative display face.
- `assets/fonts/Aztec.ttf` — loaded as the ornamental accent face.
- `Aztec Beat` was not bundled: the supplied archive explicitly states personal/non-commercial use only. Since the site is intended to sell commissions, obtain a commercial license before using it.

Please verify the license terms for Mezcal.otf and Aztec.ttf before commercial publication. The project embeds the supplied files locally; embedding does not grant additional usage rights.

## Replace placeholders
Replace `assets/images/art-placeholder.svg` with the artist's own work, update `data/projects.json`, `data/services.json`, `data/commission-queue.json`, and `data/site-config.json`. The sample service prices and queue entries are not real.

## API readiness
`services/api.js` centralizes JSON loading and a future `apiRequest()` helper. `projects.service.js` and `logo.service.js` are examples of service adapters. Switch these adapters to API endpoints when the backend is ready.

## Form and privacy
The commission form validates fields and stores demo submissions in browser localStorage. It does not send email, upload files, or store requests on a server. The queue's admin panel is only a visual preview, not authentication. For production, implement authenticated backend routes, authorization, secure file uploads, anti-spam, and server-side validation. Keep private client details out of public JSON.

## Before publishing
Confirm your final TOS wording, prices, social links, commission status, font licensing, and original artwork assets.
