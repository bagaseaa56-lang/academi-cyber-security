/* =====================================
   CYBER SECURITY ACADEMY PRO
   LEADERBOARD SYSTEM
===================================== */

// ==========================
// UPDATE RANKING
// ==========================

function updateLeaderboard() {
  // getLeaderboard() already returns sorted data via updateDatabase()
  displayLeaderboard();
  getUserRank();
}

// ==========================
// DISPLAY
// ==========================

function displayLeaderboard() {
  const box = document.getElementById('leaderboard');
  if (!box) return;

  const users = getLeaderboard(); // has try/catch in storage.js

  let html = '';
  users.slice(0, 10).forEach((item, index) => {
    const medal     = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
    // Escape all user-controlled strings before injecting into innerHTML
    const safeName  = String(item.name  || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const safeLevel = String(item.level || 1).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const safeXP    = Number(item.xp)   || 0;
    html += `
      <div class="cyber-card flex justify-between items-center p-4 glass section-card mb-3">
        <div>
          <h2 class="text-xl font-bold">${medal} #${index + 1} ${safeName}</h2>
          <p class="text-sm text-slate-300">Level: ${safeLevel}</p>
        </div>
        <span class="text-cyan-400 text-2xl font-bold">${safeXP} XP</span>
      </div>`;
  });

  box.innerHTML = html || '<p class="text-slate-400">Belum ada data leaderboard.</p>';
}

// ==========================
// GET USER RANK
// ==========================

function getUserRank() {
  const users       = getLeaderboard();
  const currentUser = getUserData();
  const rank        = users.findIndex(item => item.name === (currentUser && currentUser.name));

  const el = document.getElementById('ranking');
  if (el) el.textContent = rank >= 0 ? '#' + (rank + 1) : '-';
}
