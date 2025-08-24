// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileLinks = document.getElementById('mobileLinks');

if (menuBtn && mobileLinks) {
  menuBtn.addEventListener('click', () => {
    const open = mobileLinks.style.display === 'flex';
    mobileLinks.style.display = open ? 'none' : 'flex';
    menuBtn.setAttribute('aria-expanded', String(!open));
  });

  // Close mobile menu when clicking a link
  mobileLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileLinks.style.display = 'none';
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Respect reduced motion (soft fade on load)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  document.documentElement.style.setProperty('--fade', 'opacity 600ms ease');
  document.querySelectorAll('.card, .badge, .pill, .btn').forEach(el => {
    el.style.animation = 'fadeIn 600ms ease both';
    el.style.animationDelay = Math.random() * 300 + 'ms';
  });
}

// Simple fade-in keyframes (injected)
const style = document.createElement('style');
style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
