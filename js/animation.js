// ======================================================
// CYBER SECURITY ACADEMY PRO
// animation.js  — visual effects only
// ======================================================

// NOTE: Page navigation is handled exclusively by app.js (showViewPanel /
// openMenu). The old showPage() and showSection() functions have been removed
// to eliminate the three-way view-system conflict.

// ==========================
// CYBER PARTICLE BACKGROUND
// ==========================

function createParticles() {
  // Avoid creating a second set if already present
  if (document.getElementById('particles')) return;

  const container = document.createElement('div');
  container.id    = 'particles';
  container.setAttribute('aria-hidden', 'true');
  container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;';
  document.body.appendChild(container);

  // Limit to 40 particles (down from 80) for better low-end performance
  for (let i = 0; i < 40; i++) {
    const p          = document.createElement('span');
    p.className      = 'particle';
    p.style.left     = Math.random() * 100 + '%';
    p.style.animationDelay    = Math.random() * 5 + 's';
    p.style.animationDuration = (3 + Math.random() * 5) + 's';
    container.appendChild(p);
  }
}

// ==========================
// AUTO START
// ==========================

document.addEventListener('DOMContentLoaded', () => {
  // Only create particles on devices that can likely handle them
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    createParticles();
  }
});
