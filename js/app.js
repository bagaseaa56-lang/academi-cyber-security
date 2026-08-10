// Lightweight, robust app glue for Cyber Security Academy
// Replaces a corrupted version with defensive DOM access.

// Ensure `user` is available via storage.js
let user = typeof getUserData === 'function' ? getUserData() : { name: '' };

function login(){
  const input = document.getElementById('studentName');
  if(!input) return;
  const nama = input.value.trim();
  if(!nama) {
    alert('Masukkan nama terlebih dahulu');
    return;
  }
  if(typeof saveUser === 'function') saveUser(nama);
  user = typeof getUserData === 'function' ? getUserData() : { name: nama };
  if(typeof playSound === 'function') playSound('login');
  showDashboard();
}

function hideAllViews(){
  document.querySelectorAll('.view-panel').forEach(panel => {
    panel.classList.remove('active');
    panel.classList.add('hidden');
  });
}

function showDashboard(){
  hideAllViews();
  const target = getUserRole() === 'guru' ? document.getElementById('adminView') : document.getElementById('studentView');
  if(target){
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  const namaEl = document.getElementById('namaSiswa') || document.querySelector('[data-template-id="learner-name"]');
  if(namaEl) namaEl.innerHTML = (user && user.name) ? user.name : '';

  if(typeof loadDashboard === 'function') loadDashboard();
  if(typeof updateLeaderboard === 'function') updateLeaderboard();
}

function showLoginPage(){
  hideAllViews();
  const loginPageEl = document.getElementById('loginPage');
  if(loginPageEl){
    loginPageEl.classList.remove('hidden');
    loginPageEl.classList.add('active');
  }
}

function showLearningPage(){
  hideAllViews();
  const learningEl = document.getElementById('learningPage');
  if(learningEl){
    learningEl.classList.remove('hidden');
    learningEl.classList.add('active');
  }
}

function showMissionPage(){
  hideAllViews();
  const missionEl = document.getElementById('missionPage');
  if(missionEl){
    missionEl.classList.remove('hidden');
    missionEl.classList.add('active');
  }
}

function showAchievementsPage(){
  hideAllViews();
  const achievementEl = document.getElementById('achievementsPage');
  if(achievementEl){
    achievementEl.classList.remove('hidden');
    achievementEl.classList.add('active');
  }
}

function loginAs(role){
  const input = document.getElementById('loginName');
  if(!input) return;
  const nama = input.value.trim();
  if(!nama){
    alert('Masukkan nama terlebih dahulu');
    return;
  }
  let current = getUserData();
  current.name = nama;
  current.role = role;
  saveUserData(current);
  localStorage.setItem(STORAGE.NAME, nama);
  user = getUserData();
  showDashboard();
}

function getUserRole(){
  return (getUserData().role || 'siswa');
}

function logout(){
  if(typeof removeUser === 'function') removeUser();
  location.reload();
}

function openMenu(menu){
  switch(menu){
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
    case 'quiz': if(typeof showPage==='function') showPage('quiz'); if(typeof startQuiz==='function') startQuiz(); break;
    case 'certificate': if(typeof showPage==='function') showPage('certificate'); if(typeof loadCertificate==='function') loadCertificate(); break;
    case 'game': if(typeof showPage==='function') showPage('game'); break;
    case 'leaderboard': if(typeof showPage==='function') showPage('leaderboardPage'); if(typeof displayLeaderboard==='function') displayLeaderboard(); break;
    default:
      if(typeof showPage==='function') showPage(menu);
      break;
  }
}

// Update visible stats safely
function updateStatistic(){
  const data = (typeof getUserData==='function') ? getUserData() : user;
  const xp = document.getElementById('xp'); if(xp) xp.innerHTML = data.xp;
  const level = document.getElementById('level'); if(level) level.innerHTML = (typeof getLevelName==='function')?getLevelName():data.level;
  const badge = document.getElementById('badge'); if(badge) badge.innerHTML = (data.badge && data.badge.length)?data.badge.length:0;
  const progress = document.getElementById('progressText'); if(progress) progress.innerHTML = (data.progress!==undefined)?(data.progress+'%'):'0%';

  const xpLarge = document.getElementById('xpLarge'); if(xpLarge) xpLarge.innerHTML = data.xp;
  const levelLarge = document.getElementById('levelLarge'); if(levelLarge) levelLarge.innerHTML = (typeof getLevelName==='function')?getLevelName():data.level;
  const badgeLarge = document.getElementById('badgeLarge'); if(badgeLarge) badgeLarge.innerHTML = (data.badge && data.badge.length)?data.badge.length:0;
}

function updateProfile(){
  const user = (typeof getUserData==='function')?getUserData():{name:'',xp:0};
  const nameEl = document.getElementById('profileName'); if(nameEl) nameEl.innerHTML = user.name || '';
  const xpEl = document.getElementById('profileXP'); if(xpEl) xpEl.innerHTML = user.xp || 0;
  const levelEl = document.getElementById('profileLevel'); if(levelEl) levelEl.innerHTML = (typeof getLevelName==='function')?getLevelName():user.level;
  const progress = (user.xp || 0)/5000*100; const progressEl = document.getElementById('profileXpProgress'); if(progressEl && progressEl.style) progressEl.style.width = progress+'%';
  if(typeof loadBadges === 'function') loadBadges();
}

// Dark mode toggle if element exists
let dark = false;
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('darkMode');
  if(btn) btn.addEventListener('click', ()=>{
    dark = !dark; document.body.classList.toggle('dark'); if(typeof saveTheme==='function') saveTheme(dark? 'dark':'light');
  });
});

// Auto-save loop (non-destructive)
setInterval(()=>{
  try{ if(typeof getUserData==='function' && getUserData().name){ if(typeof saveUserData==='function') saveUserData(getUserData()); updateStatistic(); } }catch(e){}
},3000);

// initial load
window.addEventListener('load', ()=>{
  try{
    const nama = (typeof getUser === 'function')?getUser():'';
    const hasDashboard = document.getElementById('dashboard') || document.getElementById('studentView');
    if(nama && hasDashboard) showDashboard();
    updateStatistic();
  }catch(e){}
});

// safe fallback functions for missing utilities
function completeMaterial(id){ if(typeof addXP==='function') addXP(0); if(typeof addProgress==='function') addProgress(0); if(typeof addBadge==='function') addBadge('Material Completed'); }

// Export nothing; functions are global for other scripts to call
