/* main.js */
(() => {
  const html = document.documentElement;
  const header = document.querySelector('.site-header');
  const nav = header || document.querySelector('nav');
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('nav-overlay');
  const overlayClose = document.getElementById('overlay-close');
  const navLinks = document.querySelectorAll('.nav-pill a, .nav-blogs, .nav-overlay a');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // --- Active navigation state: highlight the link matching the current route ---
  (function setActiveLink() {
    const normalizeRoute = (pathname) => {
      const trimmed = pathname.replace(/\/+$/, '');
      const file = trimmed.split('/').pop() || 'index.html';
      return file.replace(/\.html?$/i, '').toLowerCase() || 'index';
    };

    const currentRoute = (() => {
      try {
        return normalizeRoute(new URL(location.href).pathname);
      } catch (e) {
        return 'index';
      }
    })();

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      try {
        const url = new URL(href, location.href);
        const sameSite = url.protocol === 'file:'
          ? location.protocol === 'file:'
          : url.origin === location.origin;
        if (!sameSite) {
          link.removeAttribute('aria-current');
          return;
        }
        const linkRoute = normalizeRoute(url.pathname);
        if (linkRoute === currentRoute) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      } catch (e) {
        // ignore malformed hrefs
      }
    });
  })();

  // --- Desktop nav entrance & sliding active indicator ---
  const desktopMQ = window.matchMedia('(min-width: 1025px)');
  if (!reduceMotion && desktopMQ.matches && header) {
    html.classList.add('nav-ready');
  }

  const navPill = document.querySelector('.nav-pill');
  let indicator = null;
  const positionIndicator = (target) => {
    if (!navPill || !indicator || !desktopMQ.matches) return;
    if (!target) {
      indicator.style.opacity = '0';
      return;
    }
    const pillRect = navPill.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    indicator.style.width = `${targetRect.width}px`;
    indicator.style.transform = `translate3d(${targetRect.left - pillRect.left}px, 0, 0)`;
    indicator.style.opacity = '1';
  };

  if (navPill) {
    const activePillLink = navPill.querySelector('a[aria-current="page"]');
    if (activePillLink) {
      indicator = document.createElement('span');
      indicator.className = 'nav-pill-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      navPill.classList.add('has-indicator');
      navPill.prepend(indicator);

      const syncActive = () => {
        if (!desktopMQ.matches) {
          indicator.style.opacity = '0';
          return;
        }
        positionIndicator(navPill.querySelector('a[aria-current="page"]'));
      };
      const onResizeIndicator = () => window.requestAnimationFrame(syncActive);
      window.addEventListener('resize', onResizeIndicator, { passive: true });
      window.addEventListener('load', onResizeIndicator, { once: true });
      if (desktopMQ.addEventListener) {
        desktopMQ.addEventListener('change', onResizeIndicator);
      }
      if ('ResizeObserver' in window) {
        new ResizeObserver(onResizeIndicator).observe(navPill);
      }
      if (document.fonts) {
        if (document.fonts.ready) document.fonts.ready.then(syncActive);
        if (document.fonts.addEventListener) {
          document.fonts.addEventListener('loadingdone', onResizeIndicator);
        }
      }
      window.requestAnimationFrame(syncActive);
    }
  }

  // --- Compact header state on scroll ---
  if (header) {
    let scrollQueued = false;
    const updateHeader = () => {
      scrollQueued = false;
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    const onScrollHeader = () => {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(updateHeader);
      }
    };
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    updateHeader();
  }

  // --- Mobile navigation overlay ---
  if (header && burger) {
    const closeMenu = (restoreFocus = false) => {
      const wasOpen = burger.getAttribute('aria-expanded') === 'true';
      if (!wasOpen && !header.classList.contains('menu-open')) return;
      header.classList.remove('menu-open');
      html.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
      if (overlay) overlay.setAttribute('aria-hidden', 'true');
      if (restoreFocus && wasOpen) burger.focus();
    };

    const openMenu = () => {
      header.classList.add('menu-open');
      html.classList.add('menu-open');
      burger.setAttribute('aria-expanded', 'true');
      if (overlay) overlay.setAttribute('aria-hidden', 'false');
      if (overlayClose && !reduceMotion) {
        window.setTimeout(() => overlayClose.focus(), 60);
      } else if (overlayClose) {
        overlayClose.focus();
      }
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeMenu(true); else openMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    if (overlayClose) overlayClose.addEventListener('click', () => closeMenu(true));

    if (overlay) {
      overlay.addEventListener('click', (event) => {
        if (event.target === overlay) closeMenu(true);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu(true);
    });

    document.addEventListener('click', (event) => {
      if (nav && !nav.contains(event.target)) closeMenu(false);
    });
  }

  // --- Footer copyright year ---
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // --- Web3Forms contact form submission ---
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

  // --- Magnetic primary CTAs (fine pointers + hover only, max 4.5px) ---
  if (finePointer && !reduceMotion) {
    const cleanups = [];
    const maxPull = 4.5;
    document.querySelectorAll('.button').forEach((btn) => {
      let rafId = 0;
      let tx = 0;
      let ty = 0;

      const apply = () => {
        rafId = 0;
        btn.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      };

      const onMove = (event) => {
        const rect = btn.getBoundingClientRect();
        const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        tx = Math.max(-1, Math.min(1, relX)) * maxPull;
        ty = Math.max(-1, Math.min(1, relY)) * maxPull;
        if (!rafId) rafId = window.requestAnimationFrame(apply);
      };

      const onReset = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        tx = 0;
        ty = 0;
        btn.style.transform = '';
      };

      btn.addEventListener('pointermove', onMove, { passive: true });
      btn.addEventListener('pointerleave', onReset, { passive: true });
      btn.addEventListener('blur', onReset);

      cleanups.push(() => {
        btn.removeEventListener('pointermove', onMove);
        btn.removeEventListener('pointerleave', onReset);
        btn.removeEventListener('blur', onReset);
        if (rafId) window.cancelAnimationFrame(rafId);
      });
    });

    window.addEventListener('pagehide', (event) => {
      if (!event.persisted) cleanups.forEach((fn) => fn());
    }, { once: true });
  }

  // --- Meaningful count-up for portfolio summary figures ---
  const counters = document.querySelectorAll('[data-countup]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const animateCounter = (el) => {
      const rawTarget = el.dataset.countup || el.textContent.trim();
      const target = parseInt(rawTarget, 10);
      if (Number.isNaN(target) || target <= 0) return;
      const padLen = rawTarget.length;
      const duration = 680;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = String(value).padStart(padLen, '0');
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    counters.forEach((el) => counterObserver.observe(el));
  }

  // --- Restrained AOS scroll reveals (progressive enhancement) ---
  if (window.AOS && !reduceMotion && window.matchMedia('(min-width: 768px)').matches) {
    html.classList.add('has-aos');
    window.AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      offset: 100,
      once: true,
      mirror: false,
      anchorPlacement: 'top-bottom'
    });
  } else {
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

/* Reveal layered K-style photo frames when they scroll into view (desktop + mobile). */
(() => {
  const frames = document.querySelectorAll('[data-k-reveal]');
  if (!frames.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    frames.forEach((frame) => frame.classList.add('is-revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-waiting');
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });
  frames.forEach((frame) => {
    frame.classList.add('is-waiting');
    observer.observe(frame);
  });
})();
