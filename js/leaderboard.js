/* =====================================
   CYBER SECURITY ACADEMY PRO
   LEADERBOARD SYSTEM
===================================== */

// ==========================
// UPDATE RANKING
// ==========================

function updateLeaderboard() {
  const users = getLeaderboard();
  users.sort((a, b) => b.xp - a.xp);
  // Persist sorted copy under its own key so displayLeaderboard reads it quickly
  localStorage.setItem('leaderboard', JSON.stringify(users));
  displayLeaderboard();
}

// ==========================
// DISPLAY
// ==========================

function displayLeaderboard() {
  const box = document.getElementById('leaderboard');
  if (!box) return;

  const users = JSON.parse(localStorage.getItem('leaderboard')) || [];

  let html = '';
  users.slice(0, 10).forEach((item, index) => {
    const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
    // Use textContent-equivalent escaping for item.name to prevent XSS
    const safeName = String(item.name).replace(/</g, '&lt;').replace(/>/g, '&gt;');
    html += `
      <div class="cyber-card flex justify-between items-center p-4 glass section-card mb-3">
        <div>
          <h2 class="text-xl font-bold">${medal} #${index + 1} ${safeName}</h2>
          <p class="text-sm text-slate-300">Level: ${item.level || 1}</p>
        </div>
        <span class="text-cyan-400 text-2xl font-bold">${item.xp} XP</span>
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

  users.sort((a, b) => b.xp - a.xp);
  const rank = users.findIndex(item => item.name === (currentUser && currentUser.name));

  const el = document.getElementById('ranking');
  if (el) el.textContent = rank >= 0 ? '#' + (rank + 1) : '-';
}

// NOTE: The permanent setInterval that re-saved and re-sorted the leaderboard
// every 5 seconds has been removed. updateLeaderboard() is now called
// explicitly from showDashboard() and after XP changes via loadDashboard().
