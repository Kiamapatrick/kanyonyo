# Kanyonyo & Associates CPA website

Static marketing website for an accounting, tax and advisory practice in Westlands, Nairobi, Kenya.

- **Stack:** plain HTML, CSS and JavaScript only. No build step, no framework, no PHP.
- **Pages:** Home (`index.html`), About Us, Services, Industries, Our Clients, Contact Us, Privacy Policy (`privacy.html`), plus `404.html`.
- **Deploy:** upload the contents of this folder to your web host's public folder (e.g. `public_html`), including `.htaccess`. Works on any Apache/cPanel or static host.
- **Live domain:** https://kanyonyo-cpa.co.ke/

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, insights belt, overview, services summary, process, values, contact & map |
| `about.html` | About — who we are, principal (CPA Stephen Kanyonyo Chege, P/1917), mission, vision, values |
| `services.html` | Services — tax, accounting, advisory, audit and financial management |
| `industries.html` | Industries served |
| `clients.html` | Our clients (Kenyan companies and regional organisations) |
| `contact.html` | Contact — Web3Forms enquiry form, phone, email, Westlands office, hours and Google Maps |
| `privacy.html` | Privacy Policy — how enquiry data is collected, used and protected |
| `404.html` | Missing-page fallback, wired by `.htaccess` |

## Assets

- `assets/css/` — `home.css` (shared design tokens, navigation, footer and home layout) plus per-page stylesheets (`about.css`, `services.css`, `industries.css`, `clients.css`, `contact.css`, `privacy.css`, `404.css`, `insights.css`, `illustrations.css`, `cookie.css`).
- `assets/js/` — `main.js` (navigation, active state, AOS setup, Web3Forms handler), `insights.js`, `belts.js`, and `cookie-consent.js` (cookie consent banner and conditional third-party resource loading).
- `assets/img/` — `logo.png`, `favicon.png`, and `og-image.png` (1200×630 social preview card).
- `assets/illustrations/` — animated and static SVG illustrations matching the `#061E5D` navy and `#F5B646` yellow brand palette.

Navigation and the footer are repeated in each HTML file, so edit all of them together.

## Contact form

`contact.html` submits asynchronously to [Web3Forms](https://web3forms.com/) (`https://api.web3forms.com/submit`). The form includes a `botcheck` honeypot, a required privacy consent checkbox, accessible status messages, and a fallback phone/email prompt if a submission fails.

## Privacy & cookie compliance

- A cookie consent banner appears on first visit, letting visitors accept, decline, or customise optional third-party resources (Google Fonts, AOS animations, Google Maps, external blog feed). Consent is stored in `localStorage` under `kanyonyo_cookie_consent`.
- Optional third-party resources are only loaded after consent is granted. The Google Maps iframe on the contact page is consent-gated via `data-consent="external"`.
- `privacy.html` covers information collected, usage, third-party processors (Web3Forms, Google Fonts, Google Maps, Apsis), cookies, data retention, and data subject rights under Kenya's Data Protection Act, 2019.

## Remaining notes

- All site photos are stored locally in `assets/img/` (swap in firm photography whenever available).
- Submit `https://kanyonyo-cpa.co.ke/sitemap.xml` in Google Search Console after deployment.
