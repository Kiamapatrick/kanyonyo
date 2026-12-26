# Kanyonyo & Associates CPA website

Static HTML, CSS and JavaScript, plus `contact.php`. No build step.

## Deploy (cPanel or any PHP host)
1. Upload the contents of this folder to `public_html`, including `.htaccess`.
2. In `contact.php`, set `TO` and `FROM`. Create the `FROM` mailbox on the domain.
3. Send a test message and check the spam folder. If mail does not arrive, switch to SMTP.

A host without PHP cannot run the form; point the form `action` at a form service that returns `{"ok": true}`.

## Add a photo
Put the image in `assets/`, then add it inside a photo box and add the class `has`:

    <div class="photo tall has"><img src="assets/consultation.jpg" alt="Client consultation"></div>

## Before launch
- Confirm phone, email, office and hours (phone and email are APSIS's).
- Confirm each client may be named.
- Replace the photo boxes.
- The 30+ years line is left out until confirmed.

Navigation and footer are repeated in each HTML file, so edit all of them together.
