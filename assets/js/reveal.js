(function () {
  "use strict";

  function initReveal() {
    const main = document.querySelector("main");
    if (!main) return;

    const excluded = ".hero-carousel, .hero-slide, .page-hero, .company-hero, .confirmation, header";
    const selector = [
      "main h2", "main h3", "main h4", "main p", "main li",
      "main .eyebrow", "main .company-kicker", "main .category",
      "main .number", "main .text-link", "main .quote-link",
      "main .cta-action", "main .stat", "main .value-card",
      "main .product-card", "main .company-tab-panel",
      "main .process-step", "main .contact-card", "main .cta-panel",
      "main img"
    ].join(",");

    const elements = Array.from(main.querySelectorAll(selector)).filter(function (el) {
      return !el.closest(excluded) &&
        !el.closest("[hidden]") &&
        !el.classList.contains("hero-content");
    });

    if (!elements.length) return;

    elements.forEach(function (el) {
      el.classList.add(el.tagName === "IMG" ? "coriel-reveal-image" : "coriel-reveal");
      const siblings = Array.from(el.parentElement.children);
      const index = siblings.indexOf(el);
      el.style.setProperty("--reveal-delay", Math.min(index * 65, 260) + "ms");
    });

    // Se o navegador não suportar IntersectionObserver, mostrar o conteúdo sem o esconder.
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -5% 0px"
    });

    elements.forEach(function (el) { observer.observe(el); });

    // Activar imediatamente os elementos que já estão visíveis no primeiro ecrã.
    requestAnimationFrame(function () {
      const limit = window.innerHeight;
      elements.forEach(function (el) {
        if (el.getBoundingClientRect().top < limit * 0.95) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReveal, { once: true });
  } else {
    initReveal();
  }
})();