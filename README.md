# Kanyonyo & Associates CPA website

Static marketing website for an accounting, tax and advisory practice in Kikuyu Town, Kenya.

- **Stack:** plain HTML, CSS and JavaScript, plus `contact.php` for the form. No build step, no framework.
- **Pages:** Home (`index.html`), About Us, Services, Industries, Our Clients, Contact Us, plus `404.html`.
- **Deploy target:** cPanel or any host with PHP. Upload everything to `public_html`, including `.htaccess`.
- **Live domain:** https://kanyonyo-cpa.co.ke/

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, tax/accounting/advisory summary, "why work with us", CTA |
| `about.html` | About — who we are, principal (CPA Stephen Kanyonyo Chege, P/1917), mission, vision, values |
| `services.html` | Services — tax, accounting and advisory with detail items |
| `industries.html` | Industries served |
| `clients.html` | Our clients |
| `contact.html` | Contact — form posting to `contact.php`, phone, email, office, hours, map link |
| `404.html` | Missing-page fallback, wired by `.htaccess` |

`assets/` holds `style.css`, `main.js`, `logo.png` and `favicon.png`.

Navigation and the footer are repeated in every HTML file, so edit all of them together.

## Deploy (cPanel or any PHP host)

1. Upload the contents of this folder to `public_html`, including `.htaccess`.
2. In `contact.php`, set `TO` and `FROM`. `FROM` must be a mailbox on the domain; create it on the host.
3. Send a test message and check the spam folder. If mail does not arrive, switch to SMTP.

A host without PHP cannot run the form; point the form `action` at a form service that returns `{"ok": true}`.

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

## Contact form (`contact.php`)

Posts JSON (`{"ok": true}` / `{"ok": false}`). Fields: `n` (name), `e` (email), `s` (subject), `m` (message). A hidden `website` spam trap discards bot submissions silently.
