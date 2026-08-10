/* =====================================
   CYBER SECURITY ACADEMY PRO
   QUIZ SYSTEM
===================================== */

/* ==========================
   QUIZ STATE
========================== */

let quizQuestions = [];
let quizIndex     = 0;
let quizScore     = 0;
let quizTimer;
let quizTime      = 20;
let quizFinished  = false;

/* ==========================
   START QUIZ
========================== */

function startQuiz() {
  quizQuestions = [...quizData];
  quizQuestions.sort(() => Math.random() - 0.5);

  quizIndex    = 0;
  quizScore    = 0;
  quizFinished = false;

  const scoreEl = document.getElementById('score');
  if (scoreEl) scoreEl.textContent = 0;

  showQuestion();
}

/* ==========================
   SHOW QUESTION
========================== */

function showQuestion() {
  clearInterval(quizTimer);

  if (quizIndex >= quizQuestions.length) {
    finishQuiz();
    return;
  }

  const data = quizQuestions[quizIndex];

  const numEl = document.getElementById('questionNumber');
  if (numEl) numEl.textContent = quizIndex + 1 + ' / ' + quizQuestions.length;

  // textContent is XSS-safe for the question text
  const questionEl = document.getElementById('question');
  if (questionEl) questionEl.textContent = data.question;

  // Build options using DOM methods — no innerHTML with user/external data
  const optionsEl = document.getElementById('options');
  if (optionsEl) {
    optionsEl.innerHTML = '';
    data.options.forEach((option, index) => {
      const btn       = document.createElement('button');
      btn.className   = 'quiz-option w-full bg-slate-700 p-4 rounded-xl text-left hover:bg-cyan-600 transition';
      btn.textContent = String.fromCharCode(65 + index) + '. ' + option;
      btn.addEventListener('click', () => checkAnswer(index));
      optionsEl.appendChild(btn);
    });
  }

  startTimer();
}

/* ==========================
   TIMER
========================== */

function startTimer() {
  quizTime = 20;

  let timerEl = document.getElementById('quizTimer');
  if (!timerEl) {
    timerEl           = document.createElement('div');
    timerEl.id        = 'quizTimer';
    timerEl.className = 'text-red-400 font-bold mt-4 mb-2';
    const container   = document.getElementById('quizContainer') || document.body;
    container.prepend(timerEl);
  }

  timerEl.textContent = '⏱ Waktu: ' + quizTime + ' detik';

  quizTimer = setInterval(() => {
    quizTime--;
    const el = document.getElementById('quizTimer');
    if (el) el.textContent = '⏱ Waktu: ' + quizTime + ' detik';

    if (quizTime <= 0) {
      clearInterval(quizTimer);
      // Time up — show correct answer briefly then advance
      _highlightTimeout();
    }
  }, 1000);
}

/* Internal — highlight correct on timeout then advance */
function _highlightTimeout() {
  const buttons = document.querySelectorAll('.quiz-option');
  buttons.forEach(btn => { btn.disabled = true; });
  const data = quizQuestions[quizIndex];
  if (buttons[data.answer]) buttons[data.answer].classList.add('bg-yellow-500');
  setTimeout(() => nextQuestion(), 1200);
}

/* ==========================
   CHECK ANSWER
========================== */

function checkAnswer(index) {
  clearInterval(quizTimer);

  const data    = quizQuestions[quizIndex];
  const buttons = document.querySelectorAll('.quiz-option');

  // Disable all buttons immediately to prevent double-click
  buttons.forEach(btn => { btn.disabled = true; });

  if (index === data.answer) {
    buttons[index].classList.add('bg-green-600');
    quizScore += 5;
    addXP(25);
    if (typeof playSound === 'function') playSound('correct');
  } else {
    buttons[index].classList.add('bg-red-600');
    if (buttons[data.answer]) buttons[data.answer].classList.add('bg-green-600');
    if (typeof playSound === 'function') playSound('wrong');
  }

  const scoreEl = document.getElementById('score');
  if (scoreEl) scoreEl.textContent = quizScore;

  // Show "Next" button so the user can advance at their own pace
  _showNextButton();
}

function _showNextButton() {
  const optionsEl = document.getElementById('options');
  if (!optionsEl) { setTimeout(() => nextQuestion(), 1200); return; }

  // Avoid adding a second Next button if one already exists
  if (document.getElementById('quizNextBtn')) return;

  const btn       = document.createElement('button');
  btn.id          = 'quizNextBtn';
  btn.className   = 'cyber-button mt-5 w-full';
  btn.textContent = quizIndex + 1 >= quizQuestions.length ? 'Lihat Hasil ▶' : 'Soal Berikutnya ▶';
  btn.addEventListener('click', () => {
    btn.remove();
    nextQuestion();
  });
  optionsEl.appendChild(btn);
}

/* ==========================
   NEXT QUESTION
========================== */

function nextQuestion() {
  quizIndex++;
  showQuestion();
}

/* ==========================
   FINISH QUIZ
========================== */

function finishQuiz() {
  quizFinished = true;
  clearInterval(quizTimer);

  // Remove timer
  const timerEl = document.getElementById('quizTimer');
  if (timerEl) timerEl.remove();

  const finalXP = quizScore * 10;
  addXP(finalXP);

  // quizScore is points (5 per question). 16 correct = 80 points
  if (quizScore >= 80) {
    unlockBadge('Quiz Master');
  }
  // Perfect score bonus
  if (quizScore === 100) {
    unlockBadge('Perfect Cyber');
  }

  saveQuizScore(quizScore);
  cekBadge(quizScore);   // show badge toast based on score tier

  // Show result in question area
  const questionEl = document.getElementById('question');
  if (questionEl) {
    // Safe: quizScore and finalXP are numbers only
    questionEl.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'text-center';
    wrap.innerHTML =
      '<h2 class="text-4xl text-cyan-400">Quiz Selesai 🎉</h2>' +
      '<p class="text-2xl mt-5">Nilai: ' + quizScore + '</p>' +
      '<p class="mt-3">Reward XP: +' + finalXP + '</p>';
    const retryBtn       = document.createElement('button');
    retryBtn.className   = 'mt-6 cyber-button';
    retryBtn.textContent = 'Ulangi Quiz';
    retryBtn.addEventListener('click', startQuiz);
    wrap.appendChild(retryBtn);
    questionEl.appendChild(wrap);
  }

  const optionsEl = document.getElementById('options');
  if (optionsEl) optionsEl.innerHTML = '';

  // Show summary modal
  try { showQuizSummary(quizScore, finalXP); } catch (e) { /* silent */ }
}

/* ==========================
   QUIZ SUMMARY MODAL
========================== */

function showQuizSummary(score, xp) {
  try { if (typeof loadDashboard === 'function') loadDashboard(); } catch (e) {}
  try { if (typeof checkCertificate === 'function') checkCertificate(); } catch (e) {}

  const modal = document.getElementById('quizSummaryModal');
  if (!modal) return;

  const scoreEl = document.getElementById('modalScore');
  const xpEl    = document.getElementById('modalXP');
  if (scoreEl) scoreEl.textContent = score;
  if (xpEl)    xpEl.textContent    = xp;

  modal.classList.remove('hidden');

  const card = document.getElementById('quizSummaryCard');
  if (card) {
    setTimeout(() => {
      card.classList.remove('scale-95', 'opacity-0');
      card.classList.add('scale-100', 'opacity-100');
    }, 10);
  }
}

function closeQuizSummary() {
  const modal = document.getElementById('quizSummaryModal');
  const card  = document.getElementById('quizSummaryCard');
  if (card) {
    card.classList.remove('scale-100', 'opacity-100');
    card.classList.add('scale-95', 'opacity-0');
    setTimeout(() => { if (modal) modal.classList.add('hidden'); }, 250);
  } else {
    if (modal) modal.classList.add('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('modalClose');
  const retryBtn = document.getElementById('modalRetry');
  const dashBtn  = document.getElementById('modalDashboard');
  if (closeBtn) closeBtn.addEventListener('click', closeQuizSummary);
  if (retryBtn) retryBtn.addEventListener('click', () => { closeQuizSummary(); startQuiz(); });
  if (dashBtn)  dashBtn.addEventListener('click',  () => { closeQuizSummary(); openMenu('home'); });
});
