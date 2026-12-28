/*main.js */
(() => {
  const header = document.querySelector('.site-header');
  const nav = header || document.querySelector('nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('primary-menu') || nav?.querySelector('.menu');

  if (nav && burger && menu) {
    const closeMenu = () => {
      if (header) header.classList.remove('menu-open');
      else nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (header) header.classList.toggle('menu-open', !isOpen);
      else nav.classList.toggle('open', !isOpen);
      burger.setAttribute('aria-expanded', String(!isOpen));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) closeMenu();
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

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

  // Keep the shared contact-form handler available for pages that include #f.
  const form = document.getElementById('f');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = document.getElementById('status');
      const button = form.querySelector('button[type="submit"], button:not([type])');
      if (!status || !button) return;

      button.disabled = true;
      status.textContent = 'Sending your message…';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form)
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error('Message submission failed');
        form.reset();
        status.textContent = 'Your message has been sent.';
      } catch (error) {
        status.textContent = 'Your message was not sent. Please email or call us using the details on this page.';
      } finally {
        button.disabled = false;
      }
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
