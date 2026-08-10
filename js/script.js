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
// BADGE TOAST HELPER  (called after quiz score is known)
// ==========================

function cekBadge(score) {
  if (score >= 90) {
    toast('🥇 Cyber Expert');
  } else if (score >= 70) {
    toast('🥈 Intermediate');
  } else if (score >= 40) {
    toast('🥉 Beginner');
  }
}
