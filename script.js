(() => {
  'use strict';

  // 1. Menu mobile acessível (abre/fecha, fecha ao clicar em link ou apertar Esc)
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('menu-mobile');

  if (menuToggle && mobileMenu) {
    const closeMenu = ({ restoreFocus = false } = {}) => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      mobileMenu.hidden = true;
      if (restoreFocus) menuToggle.focus();
    };

    const openMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Fechar menu');
      mobileMenu.hidden = false;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenu.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        menuToggle.getAttribute('aria-expanded') === 'true'
      ) {
        closeMenu({ restoreFocus: true });
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && !mobileMenu.hidden) {
        closeMenu();
      }
    });
  }

  // 2. Animações discretas ao rolar, respeitando prefers-reduced-motion
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (revealItems.length > 0) {
    const revealVisible = () => {
      const triggerY = window.innerHeight + 40;
      revealItems.forEach((item) => {
        if (item.classList.contains('is-visible')) return;
        const rect = item.getBoundingClientRect();
        if (rect.top <= triggerY) {
          item.classList.add('is-visible');
        }
      });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
      );

      revealItems.forEach((item) => observer.observe(item));
      revealVisible();
      window.addEventListener('scroll', revealVisible, { passive: true });
    }
  }

  // 3. Ano atual no rodapé
  const yearEl = document.getElementById('ano-atual');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
