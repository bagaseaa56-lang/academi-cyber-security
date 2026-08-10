// ======================================================
// CYBER SECURITY ACADEMY PRO
// storage.js
// ======================================================

// ==========================
// STORAGE KEYS
// ==========================

const STORAGE = {
  USER:        'cyberUser',
  DATABASE:    'cyberDatabase',
  NAME:        'namaSiswa',
  PROGRESS:    'progress',
  XP:          'xp',
  LEVEL:       'level',
  QUIZ:        'quizScore',
  GAME:        'gameScore',
  BADGE:       'badge',
  ACHIEVEMENT: 'achievement',
  THEME:       'theme'
};

// ==========================
// USER OBJECT
// ==========================

function defaultUser() {
  return {
    name:        '',
    role:        'siswa',
    xp:          0,
    level:       1,
    quizScore:   0,
    gameScore:   0,
    progress:    0,
    badge:       [],
    achievement: [],
    date:        new Date().toLocaleDateString()
  };
}

// ==========================
// SAVE / GET USER
// ==========================

function saveUserData(data) {
  try {
    localStorage.setItem(STORAGE.USER, JSON.stringify(data));
    updateDatabase(data);
  } catch (e) {
    // localStorage quota exceeded — fail silently rather than crash
    console.warn('saveUserData: localStorage write failed', e);
  }
}

function getUserData() {
  try {
    const raw = localStorage.getItem(STORAGE.USER);
    return raw ? JSON.parse(raw) : defaultUser();
  } catch (e) {
    // Corrupted JSON — reset to defaults
    localStorage.removeItem(STORAGE.USER);
    return defaultUser();
  }
}

// ==========================
// LOGIN / LOGOUT HELPERS
// ==========================

function saveUser(nama) {
  const user  = getUserData();
  user.name   = nama;
  saveUserData(user);
  localStorage.setItem(STORAGE.NAME, nama);
}

function getUser() {
  return localStorage.getItem(STORAGE.NAME) || '';
}

/** Clears all user data from localStorage — used by logout() */
function removeUser() {
  localStorage.removeItem(STORAGE.USER);
  localStorage.removeItem(STORAGE.NAME);
  localStorage.removeItem(STORAGE.DATABASE);
}

// ==========================
// XP SYSTEM
// ==========================

function addXP(value) {
  const user = getUserData();
  user.xp += value;

  // Level thresholds
  if      (user.xp < 500)  user.level = 1;
  else if (user.xp < 1000) user.level = 2;
  else if (user.xp < 2000) user.level = 3;
  else if (user.xp < 3500) user.level = 4;
  else if (user.xp < 5000) user.level = 5;
  else                      user.level = 6;

  saveUserData(user);
  loadDashboard();
}

function getXP() {
  return getUserData().xp;
}

// ==========================
// PROGRESS
// ==========================

function saveProgress(value) {
  const user    = getUserData();
  user.progress = Math.min(value, 100);
  saveUserData(user);
}

function getProgress() {
  return getUserData().progress;
}

/** Single canonical addProgress — script.js no longer redefines this */
function addProgress(value) {
  saveProgress(getProgress() + value);
}

// ==========================
// QUIZ
// ==========================

function saveQuizScore(score) {
  const user    = getUserData();
  user.quizScore = score;
  saveUserData(user);
}

function getQuizScore() {
  return getUserData().quizScore || 0;
}

// ==========================
// GAME SCORE
// ==========================

function saveGameScore(score) {
  const user     = getUserData();
  user.gameScore = score;
  saveUserData(user);
}

function getGameScore() {
  return getUserData().gameScore || 0;
}

// ==========================
// BADGE
// ==========================

function addBadge(name) {
  const user = getUserData();
  if (!Array.isArray(user.badge)) user.badge = [];
  if (!user.badge.includes(name)) {
    user.badge.push(name);
    saveUserData(user);
  }
}

function getBadge() {
  return getUserData().badge || [];
}

// ==========================
// ACHIEVEMENT
// ==========================

function addAchievement(name) {
  const user = getUserData();
  if (!Array.isArray(user.achievement)) user.achievement = [];
  if (!user.achievement.includes(name)) {
    user.achievement.push(name);
    saveUserData(user);
  }
}

// ==========================
// LEVEL NAME  (single definition)
// ==========================

function getLevelName() {
  const xp = getUserData().xp;
  if (xp >= 5000) return 'Cyber Legend';
  if (xp >= 3500) return 'Cyber Specialist';
  if (xp >= 2000) return 'Ethical Hacker';
  if (xp >= 1000) return 'Cyber Hunter';
  if (xp >= 500)  return 'Firewall Master';
  return 'Cyber Rookie';
}

// ==========================
// LEADERBOARD DATABASE
// ==========================

function updateDatabase(user) {
  try {
    const database = JSON.parse(localStorage.getItem(STORAGE.DATABASE) || '[]');
    const index    = database.findIndex(item => item.name === user.name);
    if (index >= 0) {
      database[index] = user;
    } else {
      database.push(user);
    }
    // Cap leaderboard at 100 entries to avoid quota issues
    database.sort((a, b) => b.xp - a.xp);
    const trimmed = database.slice(0, 100);
    localStorage.setItem(STORAGE.DATABASE, JSON.stringify(trimmed));
  } catch (e) {
    console.warn('updateDatabase: localStorage write failed', e);
  }
}

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.DATABASE) || '[]');
  } catch (e) {
    return [];
  }
}

// ==========================
// THEME
// ==========================

function saveTheme(theme) {
  localStorage.setItem(STORAGE.THEME, theme);
}

function getTheme() {
  return localStorage.getItem(STORAGE.THEME) || 'dark';
}

// ==========================
// DASHBOARD LOAD
// ==========================

function loadDashboard() {
  const user = getUserData();

  // Use textContent to prevent XSS from user-controlled name
  const nama = document.getElementById('namaSiswa');
  if (nama) nama.textContent = user.name;

  const xpEl = document.getElementById('xp');
  if (xpEl) xpEl.textContent = user.xp;

  const xpLarge = document.getElementById('xpLarge');
  if (xpLarge) xpLarge.textContent = user.xp;

  const levelEl = document.getElementById('level');
  if (levelEl) levelEl.textContent = getLevelName();

  const levelLarge = document.getElementById('levelLarge');
  if (levelLarge) levelLarge.textContent = getLevelName();

  const badgeEl = document.getElementById('badge');
  if (badgeEl) badgeEl.textContent = Array.isArray(user.badge) ? user.badge.length : 0;

  const badgeLarge = document.getElementById('badgeLarge');
  if (badgeLarge) badgeLarge.textContent = Array.isArray(user.badge) ? user.badge.length : 0;

  const xpProgress = document.getElementById('xpProgress');
  if (xpProgress) xpProgress.style.width = Math.min((user.xp / 5000) * 100, 100) + '%';

  const profileProgress = document.getElementById('profileXpProgress');
  if (profileProgress) profileProgress.style.width = Math.min((user.xp / 5000) * 100, 100) + '%';
}

// ==========================
// EXPORT DATA
// ==========================

function exportData() {
  const data = JSON.stringify(getUserData(), null, 2);
  const file = new Blob([data], { type: 'application/json' });
  const link = document.createElement('a');
  link.href     = URL.createObjectURL(file);
  link.download = 'CyberAcademy_Profile.json';
  link.click();
}

// ==========================
// RESET
// ==========================

function resetAllData() {
  if (confirm('Yakin ingin menghapus semua data? Tindakan ini tidak dapat dibatalkan.')) {
    localStorage.clear();
    location.reload();
  }
}
