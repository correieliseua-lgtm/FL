(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const selectors = ['main h1','main h2','main h3','.eyebrow','main p','.text-link','.quote-link','.product-card','.value-card','.stat','.intro-image','.company-tab','.company-tab-panel','.contact-card','.contact-info','.section-head'];
  const selector = selectors.join(',');
  const main = document.querySelector('main');
  if (!main) return;
  document.querySelectorAll('header .reveal-on-scroll, header .reveal-hero').forEach(el => {
    el.classList.remove('reveal-on-scroll', 'reveal-hero', 'is-revealed');
    el.style.removeProperty('--reveal-delay');
  });
  const elements = Array.from(main.querySelectorAll(selector)).filter((el, i, all) => all.indexOf(el) === i);
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  elements.forEach(el => {
    el.classList.add('reveal-on-scroll');
    const siblings = Array.from(el.parentElement.children).filter(child => child.matches(selector));
    el.style.setProperty('--reveal-delay', Math.min(Math.max(0, siblings.indexOf(el)) * 75, 300) + 'ms');
  });
  main.querySelectorAll('.hero-content').forEach(el => el.classList.add('reveal-hero'));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
  requestAnimationFrame(() => main.querySelectorAll('.hero-content').forEach(el => el.classList.add('is-revealed')));
})();