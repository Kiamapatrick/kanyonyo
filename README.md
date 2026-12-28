# Kanyonyo & Associates CPA website

Static marketing website for an accounting, tax and advisory practice in Kikuyu Town, Kenya.

- **Stack:** plain HTML, CSS and JavaScript only. No build step, no framework, no PHP.
- **Pages:** Home (`index.html`), About Us, Services, Industries, Our Clients, Contact Us, plus `404.html`.
- **Deploy:** upload the contents of this folder to your web host's public folder (e.g. `public_html`), including `.htaccess`. Works on any static host.
- **Live domain:** https://kanyonyo-cpa.co.ke/

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, tax/accounting/advisory summary, "why work with us", CTA |
| `about.html` | About — who we are, principal (CPA Stephen Kanyonyo Chege, P/1917), mission, vision, values |
| `services.html` | Services — tax, accounting and advisory with detail items |
| `industries.html` | Industries served |
| `clients.html` | Our clients |
| `contact.html` | Contact — phone, email, office, hours and map link (no form) |
| `404.html` | Missing-page fallback, wired by `.htaccess` |

`assets/` holds `style.css`, `main.js`, `logo.png` and `favicon.png`.

Navigation and the footer are repeated in every HTML file, so edit all of them together.

## Contact

`contact.html` lists phone, email, office and hours only. There is no form or form handler. If you want a form later, point its `action` at a form service that returns `{"ok": true}`.

## Add a photo

Photo boxes are placeholders until real images are supplied. Put the image in `assets/`, then add it inside a photo box and add the class `has`:

```html
<div class="photo tall has"><img src="assets/consultation.jpg" alt="Client consultation"></div>
```

## Before launch

- Confirm phone, email, office and hours (phone and email are currently APSIS's).
- Confirm each named client may be named publicly.
- Replace the photo boxes with real images.
- The "30+ years" line is left out until confirmed.
