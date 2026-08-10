// =====================================
// CYBER SECURITY ACADEMY
// BADGE SYSTEM — single source of truth
// =====================================

// All badge names used across quiz.js, game.js, app.js must exist here.
const badges = [
  { name: 'Cyber Rookie',    icon: '🥉', xp: 0    },
  { name: 'Firewall Master', icon: '🔥', xp: 100  },
  { name: 'Cyber Hunter',    icon: '🎯', xp: 500  },
  { name: 'Ethical Hacker',  icon: '💻', xp: 1000 },
  { name: 'Cyber Legend',    icon: '👑', xp: 2000 },
  // Special badges — unlocked by achievements, not XP threshold
  { name: 'Quiz Master',     icon: '🧠', xp: null },
  { name: 'Perfect Cyber',   icon: '💯', xp: null },
  { name: 'Game Champion',   icon: '🎮', xp: null },
  { name: 'Material Hunter', icon: '📚', xp: null }
];

// =====================================
// unlockBadge — global, deduplicates
// =====================================
function unlockBadge(name) {
  const user = getUserData();
  if (!Array.isArray(user.badge)) user.badge = [];
  if (!user.badge.includes(name)) {
    user.badge.push(name);
    saveUserData(user);
    loadBadges();
    if (typeof showToast === 'function') {
      showToast('🏅 Badge unlocked: ' + name);
    }
  }
}

// =====================================
// loadBadges — renders #badgeContainer
// =====================================
function loadBadges() {
  const user = getUserData();
  const box  = document.getElementById('badgeContainer');
  if (!box) return;

  let html = '';
  badges.forEach(badge => {
    // XP-gated badges: unlocked when xp threshold met
    // Special badges (xp: null): unlocked only when name is in user.badge[]
    const unlocked = badge.xp !== null
      ? user.xp >= badge.xp
      : (Array.isArray(user.badge) && user.badge.includes(badge.name));

    html += `
      <div class="badge-card text-center p-4 ${unlocked ? '' : 'badge-lock locked'}">
        <div class="badge-icon">${badge.icon}</div>
        <h3 class="font-bold mt-2">${badge.name}</h3>
        <p class="text-xs text-slate-400">${badge.xp !== null ? badge.xp + ' XP' : 'Prestasi'}</p>
      </div>`;
  });

  box.innerHTML = html;
}
