# Artist Portfolio — Moodboard Edition (Vanilla JS)

A multi-page artist portfolio and commission hub, built with HTML, CSS, and vanilla JavaScript ES modules.

## Run locally
From this directory, run `python -m http.server 8000`, then open `http://localhost:8000`. Do not open pages directly with `file://`; JSON fetch and ES modules need an HTTP server.

## Pages
- `index.html` — Home Menu
- `services-page/index.html` — Services and pricing
- `tos/index.html` — Terms of Service
- `commission-form/index.html` — Commission request form (Web3Forms)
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
The commission form sends text fields and reference links to Web3Forms. File attachments are not included in the free plan; hCaptcha and a honeypot are included as anti-spam measures. The queue's admin panel is only a visual preview, not authentication. For production, implement authenticated backend routes, authorization, secure file uploads, anti-spam, and server-side validation. Keep private client details out of public JSON.

## Before publishing
Confirm your final TOS wording, prices, social links, commission status, font licensing, and original artwork assets.


## Web3Forms contact / commission form integration

The existing commission form now sends submissions to Web3Forms through `services/web3forms.service.js`.

### Included
- Web3Forms API adapter (`POST https://api.web3forms.com/submit`).
- Your public access key configured in the frontend.
- Free-plan hCaptcha widget integration.
- Hidden `botcheck` honeypot field.
- Native required-field/email validation, submission state, success/error feedback and duplicate-submit prevention.
- Reference links instead of file uploads. File attachments are a paid Web3Forms feature and are not sent by the free plan.

### Required dashboard setup
1. Sign in to Web3Forms and open the access-key settings for this key.
2. Enable the hCaptcha integration for the form. The frontend includes the official widget marker and Web3Forms client script.
3. Confirm the destination email address for this access key.
4. Publish the site over HTTPS and submit a real test request.

### Security notes
The access key is a public frontend key by design; it cannot be kept secret in a static site. The hCaptcha challenge and Web3Forms server-side spam filtering provide the free-tier anti-spam protections. The hidden honeypot is an additional signal, not a replacement for captcha. Do not put private API credentials in frontend code.

The form currently sends text fields and reference URLs only. The previous local-only file preview was removed because it did not upload files to Web3Forms. Never promise the user that local preview files were delivered.

Web3Forms free tier limits and features can change; verify the current plan in your dashboard before publishing.


## Shared navigation, footer and price list
- `components/layout.js` renders the responsive navbar and footer across all pages. Update its `navigationItems` array to rename or reorder page links.
- The Services & Pricing page includes service cards and a reusable pricing table, both populated from `data/services.json`.
- Update each service's `name`, `description`, `includes`, `price`, `currency`, `image` and `active` fields. The commission form service dropdown and the pricing table use the same data.
- Social profile URLs are placeholders in `components/layout.js`; replace them before publishing.
