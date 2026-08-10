// ======================================================
// CYBER SECURITY ACADEMY PRO
// script.js  — UI helpers that don't belong elsewhere
// ======================================================

// ==========================
// DARK MODE (restore saved preference on load)
// ==========================

document.addEventListener('DOMContentLoaded', () => {
  if (typeof getTheme === 'function' && getTheme() === 'dark') {
    document.body.classList.add('dark');
  }

  // Wire up Lucide icons (safe guard — main page inline script also calls this)
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// ==========================
// FULLSCREEN TOGGLE
// ==========================

function fullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

// ==========================
// TOAST  (creates a temporary notification element)
// Falls back gracefully if the built-in #toast element is unavailable.
// ==========================

function toast(message) {
  // Prefer the built-in #toast element defined in index.html
  const existing = document.getElementById('toast');
  if (existing) {
    const textEl = document.getElementById('toastText');
    if (textEl) textEl.textContent = message;
    existing.classList.add('show');
    clearTimeout(existing._toastTimer);
    existing._toastTimer = setTimeout(() => existing.classList.remove('show'), 3200);
    return;
  }

  // Fallback: create a temporary element
  const div       = document.createElement('div');
  div.className   = 'toast';
  div.textContent = message;
  document.body.appendChild(div);
  setTimeout(() => div.classList.add('show'), 100);
  setTimeout(() => {
    div.classList.remove('show');
    setTimeout(() => div.remove(), 300);
  }, 2500);
}

// ==========================
// BADGE TOAST HELPER  (called after quiz finishes)
// Stores the badge AND shows a toast
// ==========================

function cekBadge(score) {
  // score is quiz points (5 per correct answer, max 100)
  if (score >= 90) {
    if (typeof unlockBadge === 'function') unlockBadge('Cyber Legend');
    toast('🥇 Cyber Legend — skor luar biasa!');
  } else if (score >= 70) {
    if (typeof unlockBadge === 'function') unlockBadge('Ethical Hacker');
    toast('🥈 Ethical Hacker — kerja bagus!');
  } else if (score >= 40) {
    if (typeof unlockBadge === 'function') unlockBadge('Cyber Hunter');
    toast('🥉 Cyber Hunter — terus berlatih!');
  }
}
