/* ══════════════════════════════════════
   BYANLIME — script.js
   Animaciones scroll · Nav sticky
   ══════════════════════════════════════ */

// ── Nav: se oscurece al hacer scroll ──────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── Intersection Observer: revela elementos ────────────
const revealTargets = [
  { selector: '.chaos-item',    threshold: 0.15 },
  { selector: '.feature-card',  threshold: 0.15 },
  { selector: '.audience-tag',  threshold: 0.15 },
  { selector: '.step',          threshold: 0.2  },
];

revealTargets.forEach(({ selector, threshold }) => {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);
        setTimeout(() => el.classList.add('visible'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold });

  els.forEach(el => observer.observe(el));
});

// ── Smooth scroll para enlaces internos ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
