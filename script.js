/* ============================================
   Tardetti Vinhos — Efeitos & Interações
   ============================================ */

// ── Barra de progresso de scroll ─────────────
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.prepend(progressBar);

// ── Header ───────────────────────────────────
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.body.scrollHeight - window.innerHeight;

  header.classList.toggle('scrolled', scrolled > 40);
  progressBar.style.width = (scrolled / total * 100).toFixed(2) + '%';
}, { passive: true });

// ── Menu mobile ──────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const nav        = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ── Nav link ativo no scroll ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav a[href^="#"]');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)
      );
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

// ── Reveal ao rolar ───────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });

// Elementos marcados no HTML (about, highlight)
document.querySelectorAll('[data-reveal]').forEach(el => {
  const dir = el.dataset.reveal;
  el.classList.add('reveal');
  if (dir === 'left')  el.classList.add('from-left');
  if (dir === 'right') el.classList.add('from-right');
  if (dir === 'scale') el.classList.add('scale-in');
  revealObserver.observe(el);
});

// Grids com stagger automático
document.querySelectorAll('.values-grid, .mv-grid, .contact-grid').forEach(grid => {
  [...grid.children].forEach((child, i) => {
    child.classList.add('reveal');
    child.style.transitionDelay = (i * 0.11) + 's';
    revealObserver.observe(child);
  });
});

// ── Heading underline animada ────────────────
const headingObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('heading-visible');
      headingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('.section > .container > h2, .highlight-text h2').forEach(h =>
  headingObserver.observe(h)
);

// ── Counter animation ────────────────────────
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

function animateCount(el) {
  const target   = parseInt(el.dataset.count);
  const prefix   = el.dataset.prefix || '';
  const suffix   = el.dataset.suffix || '';
  const duration = 1800;
  let start      = null;

  function step(ts) {
    if (!start) start = ts;
    const pct   = Math.min((ts - start) / duration, 1);
    const value = Math.floor(easeOutCubic(pct) * target);
    el.textContent = prefix + value + suffix;
    if (pct < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target.dataset.count) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ── Parallax suave no Hero ───────────────────
const heroContent = document.querySelector('.hero-content');
const heroBg      = document.querySelector('.hero-bg-deco');

if (heroContent) {
  const heroHeight = () => document.querySelector('.hero').offsetHeight;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < heroHeight()) {
      const ratio = y / heroHeight();
      heroContent.style.transform = `translateY(${y * 0.27}px)`;
      heroContent.style.opacity   = Math.max(0, 1 - ratio * 1.5).toFixed(3);
      if (heroBg) heroBg.style.transform = `translateY(${y * 0.12}px)`;
    }
  }, { passive: true });
}
