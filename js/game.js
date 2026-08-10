/* =====================================
   CYBER SECURITY ACADEMY PRO
   GAME SYSTEM
===================================== */

/* ==========================
   GAME STATE
========================== */

let gameScore = 0;
let gameLife  = 3;

/* ==========================
   OPEN GAME
========================== */

function playGame(type) {
  gameScore = 0;
  gameLife  = 3;

  switch (type) {
    case 'password': passwordGame(); break;
    case 'phishing': phishingGame(); break;
    case 'firewall': firewallGame(); break;
    case 'network':  networkGame();  break;
  }
}

/* ==========================
   PASSWORD MASTER
========================== */

function passwordGame() {
  const answer = prompt(
    '🔐 PASSWORD MASTER\n\nBuat password kuat:\n\nMinimal 8 karakter + angka + simbol'
  );

  // null = user cancelled prompt
  if (answer === null) {
    loseGame('Tidak ada input password');
    return;
  }

  let score = 0;
  if (answer.length >= 8)          score += 50;
  if (/[0-9]/.test(answer))        score += 25;
  if (/[^A-Za-z0-9]/.test(answer)) score += 25;

  if (score >= 75) {
    winGame('Password kuat!', 100);
  } else {
    loseGame('Password terlalu lemah');
  }
}

/* ==========================
   PHISHING HUNTER
========================== */

function phishingGame() {
  const answer = confirm(
    '🎣 PHISHING DETECTOR\n\nEmail:\n\n' +
    '\'Anda menang hadiah iPhone, klik link sekarang!\'\n\nApakah ini phishing?'
  );

  if (answer) {
    winGame('Berhasil mendeteksi phishing!', 150);
  } else {
    loseGame('Email phishing terlewat!');
  }
}

/* ==========================
   FIREWALL DEFENSE
========================== */

function firewallGame() {
  const attacks = ['Malware', 'User Normal', 'DDoS', 'Admin Login'];
  const random  = attacks[Math.floor(Math.random() * attacks.length)];
  const block   = confirm(
    '🛡 FIREWALL DEFENSE\n\nTraffic masuk:\n\n' + random + '\n\nBlokir?'
  );

  if ((random === 'Malware' || random === 'DDoS') && block) {
    winGame('Serangan berhasil diblokir!', 200);
  } else if (random === 'User Normal' && !block) {
    winGame('Akses normal diterima!', 200);
  } else {
    loseGame('Keputusan firewall salah!');
  }
}

/* ==========================
   NETWORK PUZZLE
========================== */

function networkGame() {
  const answer = prompt(
    '🌐 NETWORK PUZZLE\n\nUrutkan keamanan jaringan:\n\n' +
    'A. Router\nB. Firewall\nC. Client\n\nJawaban contoh: C-A-B'
  );

  // null = user cancelled
  if (answer === null) {
    loseGame('Tidak ada jawaban');
    return;
  }

  if (answer.trim().toUpperCase() === 'C-A-B') {
    winGame('Topologi jaringan benar!', 250);
  } else {
    loseGame('Konfigurasi salah');
  }
}

/* ==========================
   GAME WIN
========================== */

function winGame(message, reward) {
  if (typeof playSound === 'function') playSound('win');

  addXP(reward);
  // addBadge handles the array correctly — do NOT do user.badge++ here
  if (typeof unlockBadge === 'function') unlockBadge('Game Champion');

  alert('🎉 MENANG!\n\n' + message + '\n\n+' + reward + ' XP');
}

/* ==========================
   GAME LOSE
========================== */

function loseGame(message) {
  gameLife--;

  if (gameLife <= 0) {
    alert('💀 GAME OVER\n\n' + message);
  } else {
    alert('❌ Salah!\n\nNyawa tersisa: ' + gameLife);
  }
}

/* ==========================
   GAME SCORE (UI helper)
========================== */

function addGameScore(value) {
  gameScore += value;
  const el = document.getElementById('gameScore');
  if (el) el.textContent = gameScore;
}
