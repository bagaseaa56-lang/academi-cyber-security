// ======================================================
// CYBER SECURITY ACADEMY PRO
// app.js  — main application glue
// ======================================================

// Cached reference to the current user; refreshed on login/reload.
let user = typeof getUserData === 'function' ? getUserData() : { name: '' };

// ==========================
// VIEW SYSTEM  (single, canonical)
// All navigation goes through hideAllViews() + show the target panel.
// animation.js showPage() and script.js showSection() are retired.
// ==========================

function hideAllViews() {
  document.querySelectorAll('.view-panel').forEach(panel => {
    panel.classList.remove('active');
    panel.classList.add('hidden');
  });
}

function showViewPanel(id) {
  hideAllViews();
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('hidden');
    el.classList.add('active');
  }
}

// ==========================
// NAMED PAGE HELPERS
// ==========================

function showLoginPage()       { showViewPanel('loginPage'); }
function showDashboard() {
  showViewPanel(getUserRole() === 'guru' ? 'adminView' : 'studentView');
  updateStatistic();
  if (typeof loadDashboard    === 'function') loadDashboard();
  if (typeof updateLeaderboard === 'function') updateLeaderboard();
}
function showLearningPage()    { showViewPanel('learningPage'); }
function showMissionPage()     { showViewPanel('missionPage'); }
function showAchievementsPage(){ showViewPanel('achievementsPage'); }

// ==========================
// LOGIN / LOGOUT
// ==========================

function loginAs(role) {
  const input = document.getElementById('loginName');
  if (!input) return;

  const nama = input.value.trim();
  if (!nama) {
    alert('Masukkan nama terlebih dahulu');
    return;
  }

  let current  = getUserData();
  current.name = nama;
  current.role = role;
  saveUserData(current);
  localStorage.setItem(STORAGE.NAME, nama);

  user = getUserData();
  if (typeof playSound === 'function') playSound('login');

  // Award First Login badge once
  if (typeof unlockBadge === 'function') unlockBadge('Cyber Rookie');

  showDashboard();
}

function getUserRole() {
  return getUserData().role || 'siswa';
}

function logout() {
  if (confirm('Yakin ingin keluar?')) {
    if (typeof removeUser === 'function') removeUser();
    location.reload();
  }
}

// ==========================
// MENU ROUTER
// ==========================

function openMenu(menu) {
  switch (menu) {
    case 'Dashboard':
    case 'home':
      showDashboard();
      break;
    case 'Learning Paths':
    case 'learning':
      showLearningPage();
      break;
    case 'Missions':
      showMissionPage();
      break;
    case 'Achievements':
      showAchievementsPage();
      break;
    case 'quiz':
      showViewPanel('quizPage');
      if (typeof startQuiz === 'function') startQuiz();
      break;
    case 'certificate':
      showViewPanel('certificatePage');
      if (typeof loadCertificate  === 'function') loadCertificate();
      if (typeof checkCertificate === 'function') checkCertificate();
      break;
    case 'game':
      showViewPanel('gamePage');
      break;
    case 'leaderboard':
      showViewPanel('leaderboardPage');
      if (typeof displayLeaderboard === 'function') displayLeaderboard();
      break;
    default:
      showViewPanel(menu);
      break;
  }
}

// ==========================
// STAT UPDATES  (textContent — XSS-safe)
// ==========================

function updateStatistic() {
  const data = typeof getUserData === 'function' ? getUserData() : user;

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  set('xp',          data.xp);
  set('xpLarge',     data.xp);
  set('level',       typeof getLevelName === 'function' ? getLevelName() : data.level);
  set('levelLarge',  typeof getLevelName === 'function' ? getLevelName() : data.level);
  set('badge',       Array.isArray(data.badge) ? data.badge.length : 0);
  set('badgeLarge',  Array.isArray(data.badge) ? data.badge.length : 0);
  set('progressText', (data.progress !== undefined ? data.progress : 0) + '%');
}

function updateProfile() {
  const data = typeof getUserData === 'function' ? getUserData() : { name: '', xp: 0 };

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  set('profileName',  data.name  || '');
  set('profileXP',    data.xp    || 0);
  set('profileLevel', typeof getLevelName === 'function' ? getLevelName() : data.level);

  const pct      = Math.min(((data.xp || 0) / 5000) * 100, 100);
  const progEl   = document.getElementById('profileXpProgress');
  if (progEl && progEl.style) progEl.style.width = pct + '%';

  if (typeof loadBadges === 'function') loadBadges();
}

// ==========================
// completeMaterial  (was a no-op — now awards real XP/progress)
// ==========================

function completeMaterial(id) {
  const mat = typeof materiData !== 'undefined'
    ? materiData.find(m => m.id === id)
    : null;

  const xpReward       = mat ? mat.xp : 50;
  const progressReward = 10;   // each module = 10% progress

  if (typeof addXP       === 'function') addXP(xpReward);
  if (typeof addProgress === 'function') addProgress(progressReward);
  if (typeof unlockBadge === 'function') unlockBadge('Material Hunter');

  if (typeof showToast === 'function') {
    showToast('✅ Modul selesai! +' + xpReward + ' XP');
  }
}

// ==========================
// DARK MODE
// ==========================

let dark = false;
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('darkMode');
  if (btn) btn.addEventListener('click', () => {
    dark = !dark;
    document.body.classList.toggle('dark', dark);
    if (typeof saveTheme === 'function') saveTheme(dark ? 'dark' : 'light');
  });
});

// ==========================
// INITIAL LOAD
// ==========================

window.addEventListener('load', () => {
  try {
    const nama = typeof getUser === 'function' ? getUser() : '';
    if (nama && document.getElementById('studentView')) {
      user = getUserData();
      showDashboard();
    } else {
      showLoginPage();
    }
    updateStatistic();
  } catch (e) {
    // silently ignore startup errors
  }
});
