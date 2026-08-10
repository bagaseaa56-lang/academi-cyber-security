// ======================================================
// CYBER SECURITY ACADEMY PRO
// certificate.js
// ======================================================

// ==========================
// LOAD CERTIFICATE
// ==========================

function loadCertificate() {
  const user = getUserData();

  // Use textContent throughout to prevent XSS from user-supplied name
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  set('certNama',  user.name);
  set('certLevel', typeof getLevelName === 'function' ? getLevelName() : user.level);
  set('certXP',    user.xp + ' XP');
  set('certQuiz',  user.quizScore);
  set('certGame',  user.gameScore);
  set('certBadge', Array.isArray(user.badge) ? user.badge.length : 0);
  set('certDate',  new Date().toLocaleDateString('id-ID'));
}

// ==========================
// CHECK KELULUSAN
// ==========================

function checkCertificate() {
  const user   = getUserData();
  const status = document.getElementById('certificateStatus');
  if (!status) return;

  // 16/20 correct answers = quizScore of 80 (each correct = 5 pts)
  if (user.quizScore >= 80 && user.progress >= 70) {
    status.textContent = '🎓 Sertifikat Aktif';
    status.className   = 'text-green-400';
  } else {
    status.textContent = '🔒 Selesaikan quiz (nilai ≥80) dan materi (≥70%) untuk membuka sertifikat.';
    status.className   = 'text-red-400';
  }
}

// ==========================
// DOWNLOAD PDF
// ==========================

function downloadCertificate() {
  const element = document.querySelector('.certificate');
  if (!element) {
    alert('Elemen sertifikat tidak ditemukan.');
    return;
  }

  const option = {
    margin:      10,
    filename:    'Cyber_Security_Certificate.pdf',
    image:       { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF:       { unit: 'mm', format: 'a4', orientation: 'landscape' }
  };

  // html2pdf is an optional library — guard against it not being loaded
  if (typeof html2pdf === 'function') {
    html2pdf().from(element).set(option).save();
  } else {
    alert('Library pdf belum dimuat. Tambahkan html2pdf.js untuk fitur ini.');
  }
}

// ==========================
// SHARE CERTIFICATE
// ==========================

function shareCertificate() {
  const user = getUserData();
  const text =
    `Saya ${user.name} telah menyelesaikan Cyber Security Academy\n` +
    `Level: ${typeof getLevelName === 'function' ? getLevelName() : user.level}\n` +
    `XP: ${user.xp}`;

  if (navigator.share) {
    navigator.share({ title: 'Cyber Security Academy', text });
  } else {
    alert(text);
  }
}

// ==========================
// AUTO LOAD
// ==========================

document.addEventListener('DOMContentLoaded', () => {
  // Only auto-load when the certificate section is actually visible
  const certSection = document.getElementById('certificatePage');
  if (certSection && !certSection.classList.contains('hidden')) {
    loadCertificate();
    checkCertificate();
  }
});
