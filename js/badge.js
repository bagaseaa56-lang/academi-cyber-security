// =====================================
// CYBER SECURITY ACADEMY
// BADGE SYSTEM
// =====================================

// Single source of truth for badges — aligned with data/badge.json thresholds
// but using XP as the unlock gate (consistent with storage.js XP system).
const badges = [
  { name: "Cyber Rookie",   icon: "🥉", xp: 0    },
  { name: "Firewall Master",icon: "🔥", xp: 100  },
  { name: "Cyber Hunter",   icon: "🎯", xp: 500  },
  { name: "Ethical Hacker", icon: "💻", xp: 1000 },
  { name: "Cyber Legend",   icon: "👑", xp: 2000 }
];

// =====================================
// unlockBadge — globally accessible
// =====================================
function unlockBadge(name) {
  const user = getUserData();
  if (!Array.isArray(user.badge)) user.badge = [];
  if (!user.badge.includes(name)) {
    user.badge.push(name);
    saveUserData(user);
    loadBadges();
    // Show toast if available, otherwise silent
    if (typeof showToast === 'function') {
      showToast('🏅 Badge unlocked: ' + name);
    }
  }
}

// =====================================
// loadBadges — renders badge grid
// =====================================
function loadBadges() {
  const user = getUserData();
  const box  = document.getElementById('badgeContainer');
  if (!box) return;

  let html = '';
  badges.forEach(badge => {
    const unlocked = user.xp >= badge.xp;
    html += `
      <div class="badge-card ${unlocked ? '' : 'badge-lock locked'}">
        <div class="badge-icon">${badge.icon}</div>
        <h3>${badge.name}</h3>
        <p>${badge.xp} XP</p>
      </div>`;
  });

  box.innerHTML = html;
}
