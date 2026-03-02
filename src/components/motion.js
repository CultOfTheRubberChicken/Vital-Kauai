// Vital Kauai cinematic micro-interactions
export function initReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
  els.forEach(el => io.observe(el));
}

export function initParallax() {
  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!layers.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const onScroll = () => {
    const y = window.scrollY || 0;
    layers.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax') || '0.15');
      el.style.transform = `translate3d(0, ${y * speed * -0.12}px, 0) scale(1.05)`;
    });
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}
