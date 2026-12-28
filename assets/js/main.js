/*main.js */
(() => {
  const header = document.querySelector('.site-header');
  const html = document.documentElement;
  const nav = header || document.querySelector('nav');
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('nav-overlay');
  const overlayClose = document.getElementById('overlay-close');
  const navLinks = document.querySelectorAll('.nav-pill a, .nav-blogs, .nav-overlay a');

  // --- Active navigation state: highlight the link matching the current route ---
  (function setActiveLink() {
    const currentFile = (() => {
      try {
        const pathname = new URL(location.href).pathname;
        const file = pathname.split('/').pop();
        return file || 'index.html';
      } catch (e) {
        return 'index.html';
      }
    })();

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      try {
        const linkFile = (() => {
          const pathname = new URL(href, location.href).pathname;
          const file = pathname.split('/').pop();
          return file || 'index.html';
        })();
        if (linkFile === currentFile) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      } catch (e) {
        // ignore malformed hrefs
      }
    });
  })();

  if (header && burger) {
    const closeMenu = () => {
      header.classList.remove('menu-open');
      html.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
      if (overlay) overlay.setAttribute('aria-hidden', 'true');
    };

    const openMenu = () => {
      header.classList.add('menu-open');
      html.classList.add('menu-open');
      burger.setAttribute('aria-expanded', 'true');
      if (overlay) overlay.setAttribute('aria-hidden', 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeMenu(); else openMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    if (overlayClose) overlayClose.addEventListener('click', closeMenu);

    if (overlay) {
      overlay.addEventListener('click', (event) => {
        if (event.target === overlay) closeMenu();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) closeMenu();
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Web3Forms contact form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = document.getElementById('form-status');
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (!status || !submitBtn) return;

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      status.classList.remove('is-error');
      status.textContent = 'Sending your enquiry...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(contactForm)
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Submission failed');
        contactForm.reset();
        status.textContent = 'Thank you. Your enquiry has been sent and we will respond shortly.';
      } catch (error) {
        status.classList.add('is-error');
        status.textContent = 'We could not send your enquiry right now. Please call +254 722 670 127 or email info@apsis.co.ke.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.AOS && !reduceMotion && window.matchMedia('(min-width: 821px)').matches) {
    window.AOS.init({
      duration: 720,
      easing: 'ease-out-cubic',
      offset: 75,
      once: true,
      mirror: false,
      anchorPlacement: 'top-bottom'
    });
  } else {
    // Keep all content visible when AOS is unavailable or motion is reduced.
    document.querySelectorAll('[data-aos]').forEach((element) => {
      element.removeAttribute('data-aos');
      element.removeAttribute('data-aos-delay');
      element.removeAttribute('data-aos-duration');
    });
  }
})();

/* Start the "why" illustration when it scrolls into view. Without JS or with reduced motion the still version stays. */
(() => {
  const art = document.querySelector('img[data-animate]');
  if (!art || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  art.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    art.src = art.dataset.animate;
    observer.disconnect();
  }, { threshold: 0.35 }).observe(art);
})();

/* Draw each sector icon when it scrolls into view. */
(() => {
  const icons = document.querySelectorAll('.sector-icon');
  if (!icons.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  icons.forEach((icon) => {
    icon.classList.add('is-waiting');
    observer.observe(icon);
  });
})();

/* The cover follows the scroll. Without JS or with reduced motion it stays fully shown. */
(() => {
  const frame = document.querySelector('.work-cover-frame');
  if (!frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let queued = false;
  const update = () => {
    queued = false;
    const vh = window.innerHeight;
    const progress = (vh * 0.5 - frame.getBoundingClientRect().top) / (vh * 0.35);
    frame.style.setProperty('--cover', Math.min(1, Math.max(0, progress)).toFixed(3));
  };
  const queue = () => {
    if (!queued) { queued = true; window.requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();
