/* Cookie consent banner — Kanyonyo & Associates CPA
   Manages visitor consent for optional third-party resources under the
   Kenya Data Protection Act, 2019. */
(() => {
  const STORAGE_KEY = 'kanyonyo_cookie_consent';
  const CONSENT_DEFAULTS = {
    essential: true,
    functional: false,
    external: false
  };

  // Optional third-party resources loaded only when consent is granted.
  // Scripts that need a load callback (AOS JS) are handled specially.
  const RESOURCES = {
    functional: [
      { tag: 'link', rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&display=swap' },
      { tag: 'link', rel: 'stylesheet', href: 'https://unpkg.com/aos@2.3.4/dist/aos.css' },
      { tag: 'script', src: 'https://unpkg.com/aos@2.3.4/dist/aos.js' }
    ],
    external: [
      { tag: 'script', src: 'https://www.apsis.co.ke/js/blog-feed.js', defer: true },
      { tag: 'link', rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { tag: 'link', rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
    ]
  };

  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  let consent = null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    consent = stored ? JSON.parse(stored) : null;
  } catch (e) {
    consent = null;
  }

  // --- Load a resource element into <head> ---
  function loadResource(res, onLoad) {
    const el = document.createElement(res.tag);
    Object.keys(res).forEach((k) => {
      if (k === 'tag') return;
      el.setAttribute(k, res[k]);
    });
    if (onLoad && res.tag === 'script') {
      el.onload = onLoad;
      el.onerror = onLoad;
    }
    document.head.appendChild(el);
    return el;
  }

  // --- Remove scroll-animation attributes when functional consent is declined ---
  function disableAOS() {
    document.querySelectorAll('[data-aos]').forEach((el) => {
      el.removeAttribute('data-aos');
      el.removeAttribute('data-aos-delay');
      el.removeAttribute('data-aos-duration');
    });
  }

  // --- Initialise AOS scroll reveals after functional consent is granted ---
  function initAOS() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      window.AOS &&
      !reduceMotion &&
      window.matchMedia('(min-width: 768px)').matches
    ) {
      document.documentElement.classList.add('has-aos');
      window.AOS.init({
        duration: 600,
        easing: 'ease-out-cubic',
        offset: 100,
        once: true,
        mirror: false,
        anchorPlacement: 'top-bottom'
      });
    } else {
      disableAOS();
    }
  }

  // --- Apply consent: load resources for granted categories ---
  function applyConsent(c) {
    const deferredScripts = [];

    if (c.functional) {
      RESOURCES.functional.forEach((res) => {
        if (res.tag === 'script') {
          deferredScripts.push(res);
        } else {
          loadResource(res);
        }
      });
    } else {
      disableAOS();
    }
    if (c.external) {
      RESOURCES.external.forEach(loadResource);
    }
    // Google Maps iframe on contact page is handled by data-consent attribute
    document.querySelectorAll('iframe[data-consent]').forEach((iframe) => {
      const cat = iframe.getAttribute('data-consent');
      if (c[cat]) {
        iframe.src = iframe.dataset.src;
        iframe.removeAttribute('data-consent');
      }
    });

    // Load deferred scripts (e.g. AOS JS) then initialise
    if (deferredScripts.length > 0) {
      let loaded = 0;
      deferredScripts.forEach((res) => {
        loadResource(res, () => {
          loaded += 1;
          if (loaded === deferredScripts.length) {
            initAOS();
          }
        });
      });
    } else if (c.functional) {
      initAOS();
    }
  }

  // If consent already given, apply it and skip banner/toggle.
  if (consent) {
    applyConsent(consent);
    return;
  }

  // --- No consent yet: show a small floating toggle pill that expands the full banner ---
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Cookie preferences');

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'cookie-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'cookie-banner');
  toggle.setAttribute('aria-label', 'Open cookie preferences');
  toggle.innerHTML =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
    '<circle cx="8" cy="8" r="6.2"/>' +
    '<circle cx="5.7" cy="6.2" r=".8" fill="currentColor" stroke="none"/>' +
    '<circle cx="10.2" cy="7.2" r=".7" fill="currentColor" stroke="none"/>' +
    '<circle cx="7.4" cy="10.4" r=".8" fill="currentColor" stroke="none"/>' +
    '</svg><span>Cookies</span>';
  banner.parentNode.insertBefore(toggle, banner);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'cookie-close';
  closeBtn.setAttribute('aria-label', 'Minimise cookie preferences');
  closeBtn.innerHTML =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M5 5l10 10M15 5L5 15"/>' +
    '</svg>';
  banner.appendChild(closeBtn);

  const btnAccept = banner.querySelector('.cookie-btn--primary');
  const btnDecline = banner.querySelector('.cookie-btn--secondary');
  const btnCustomize = banner.querySelector('.cookie-btn--outline');
  const details = banner.querySelector('.cookie-details');
  const summaryEl = details ? details.querySelector('summary') : null;

  function openBanner() {
    banner.style.display = 'flex';
    banner.scrollTop = 0;
    toggle.style.display = 'none';
    toggle.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  }

  function closeBanner(restoreFocus) {
    banner.style.display = 'none';
    toggle.style.display = 'inline-flex';
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }

  function saveAndClose(c) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
    } catch (e) {}
    banner.style.display = 'none';
    toggle.style.display = 'none';
    toggle.setAttribute('aria-expanded', 'false');
    applyConsent(c);
  }

  toggle.addEventListener('click', openBanner);
  closeBtn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    closeBanner(true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && banner.style.display === 'flex') {
      closeBanner(true);
    }
  });

  if (btnAccept) {
    btnAccept.addEventListener('click', () => saveAndClose({ essential: true, functional: true, external: true }));
  }

  if (btnDecline) {
    btnDecline.addEventListener('click', () => saveAndClose(CONSENT_DEFAULTS));
  }

  if (btnCustomize && details) {
    btnCustomize.addEventListener('click', () => {
      details.open = !details.open;
    });
  }

  if (summaryEl && details) {
    summaryEl.addEventListener('click', (event) => {
      event.preventDefault();
      details.open = !details.open;
    });
  }
})();
