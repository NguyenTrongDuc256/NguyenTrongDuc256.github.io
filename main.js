const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 540px)');

if (toggle && navigation) {
  document.documentElement.classList.add('nav-ready');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open ? 'Đóng <span aria-hidden="true">−</span>' : 'Menu <span aria-hidden="true">+</span>';
    navigation.classList.toggle('is-open', open);
  };
  const syncMenu = () => {
    toggle.hidden = !mobile.matches;
    setMenu(false);
  };
  syncMenu();
  mobile.addEventListener('change', syncMenu);
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    setMenu(false);
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
}

if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('#navigation a')];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section').forEach((section) => observer.observe(section));
}

// Animate once on entry; content stays readable without JS or animation support.
(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Map();
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      if (motion.matches || target.contains(document.activeElement)) return;
      const animation = target.animate([
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      running.set(target, animation);
      animation.onfinish = animation.oncancel = () => running.delete(target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.project, .job, .skill-row, .about-copy, .contact-top, .section-heading:not(.sticky-heading)').forEach((element) => {
    // Leave already-visible content and restored scroll positions undisturbed.
    if (element.getBoundingClientRect().top >= innerHeight) reveal.observe(element);
  });
  document.addEventListener('focusin', (event) => {
    running.forEach((animation, element) => {
      if (element.contains(event.target)) animation.cancel();
    });
  });
  const cancelAll = () => running.forEach(animation => animation.cancel());
  motion.addEventListener('change', () => { if (motion.matches) cancelAll(); });
  window.addEventListener('beforeprint', cancelAll);
})();
