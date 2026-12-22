/* ==========================================================================
   Pavithra A — Personal Portfolio Script
   Pure Vanilla JavaScript | Navigation, Scroll Spy & Reveal Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('.section-observed');
  const revealItems = document.querySelectorAll('.reveal');
  const backToTop = document.getElementById('backToTop');
  const copyrightYear = document.getElementById('copyrightYear');

  /* ---------- 1. Dynamic Copyright Year ---------- */
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  /* ---------- 2. Responsive Mobile Navigation ---------- */
  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('open'));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (mobileDrawer.classList.contains('open') && header && !header.contains(event.target)) {
        setDrawerOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ---------- 3. Scroll Header, Progress Bar & Back-to-Top ---------- */
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

    if (header) header.classList.toggle('scrolled', y > 18);
    if (scrollProgress) scrollProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (backToTop) backToTop.classList.toggle('visible', y > 360);

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4. Active Section Highlighting ---------- */
  function setActiveLink(sectionId) {
    const desktopId = sectionId === 'achievements' ? 'certifications' : sectionId;

    desktopLinks.forEach((link) => {
      const match = link.dataset.section === desktopId;
      link.classList.toggle('active', match);
      if (match) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    mobileLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -56% 0px', threshold: 0 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- 5. Scroll Reveal Animations ---------- */
  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }
});
