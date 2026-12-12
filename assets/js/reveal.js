(function () {
  "use strict";
  const main = document.querySelector("main");
  if (!main || !("IntersectionObserver" in window)) return;

  // Áreas de destaque superiores e o cabeçalho ficam intocados.
  const excluded = ".hero-carousel, .hero-slide, .page-hero, .company-hero, .confirmation";
  const selector = [
    "main h2", "main h3", "main p", "main .eyebrow",
    "main .company-kicker", "main .text-link", "main .quote-link",
    "main .cta-action", "main .stat", "main .value-card",
    "main .product-card", "main .company-tab-panel",
    "main .process-step", "main .contact-card",
    "main .intro-image img", "main .product-photo img",
    "main .company-story-visual img", "main .company-area-card img",
    "main .company-values-grid img", "main figure img"
  ].join(",");

  const elements = Array.from(main.querySelectorAll(selector)).filter((el) =>
    !el.closest(excluded) &&
    !el.closest("header") &&
    !el.closest("[hidden]") &&
    !el.classList.contains("hero-content")
  );

  elements.forEach((el, index) => {
    el.classList.add(el.matches("img") ? "coriel-reveal-image" : "coriel-reveal");
    // Pequeno escalonamento por grupos, sem atrasar excessivamente o conteúdo.
    const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
    el.style.setProperty("--reveal-delay", Math.min(siblingIndex * 75, 300) + "ms");
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

  elements.forEach((el) => observer.observe(el));
})();