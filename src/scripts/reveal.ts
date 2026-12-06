/**
 * Fades sections in on first view. Content is visible by default; the hidden
 * state only applies once this script adds `.reveal-ready` to <html>
 * (see global.css), and each element is revealed once.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (reduced || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  // Only now hide not-yet-seen sections; if this script never runs, content simply stays visible.
  const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
  targets.forEach((el) => {
    if (inView(el)) el.classList.add('is-visible');
  });
  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => observer.observe(el));
}
