# Kanyonyo & Associates CPA website

Static marketing website for an accounting, tax and advisory practice in Westlands, Nairobi, Kenya.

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
| `contact.html` | Contact — Web3Forms enquiry form, phone, email, Westlands office, hours and Google Maps |
| `privacy.html` | Privacy Policy — how enquiry data is collected, used and protected |
| `404.html` | Missing-page fallback, wired by `.htaccess` |

`assets/css/` holds `home.css` and page stylesheets; `assets/js/` holds `main.js`, `insights.js`, and `belts.js`; `assets/img/` holds `logo.png` and `favicon.png`; `assets/illustrations/` holds the SVG illustrations.

Navigation and the footer are repeated in every HTML file, so edit all of them together.

## Contact

`contact.html` includes a frontend enquiry form connected to Web3Forms (`https://api.web3forms.com/submit`), plus direct phone, email, office and hours details.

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
