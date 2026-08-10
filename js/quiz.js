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
  if (numEl) numEl.textContent = quizIndex + 1;

  // Use textContent — question text comes from controlled quizData, but
  // keep it safe in case data ever comes from an external source.
  const questionEl = document.getElementById('question');
  if (questionEl) questionEl.textContent = data.question;

  let html = '';
  data.options.forEach((option, index) => {
    html += `
      <button
        class="quiz-option w-full bg-slate-700 p-4 rounded-xl text-left hover:bg-cyan-600 transition"
        onclick="checkAnswer(${index})">
        ${String.fromCharCode(65 + index)}. ${option}
      </button>`;
  });

  const optionsEl = document.getElementById('options');
  if (optionsEl) optionsEl.innerHTML = html;

  startTimer();
}

/* ==========================
   TIMER
========================== */

function startTimer() {
  quizTime = 20;

  // Re-use existing timer element, or insert into the quiz container.
  // The container used here is 'quizContainer' (added to HTML) with a
  // fallback to the document body so the timer always works.
  let timerEl = document.getElementById('quizTimer');
  if (!timerEl) {
    timerEl            = document.createElement('div');
    timerEl.id         = 'quizTimer';
    timerEl.className  = 'text-red-400 font-bold mt-4 mb-2';
    const container    = document.getElementById('quizContainer') || document.body;
    container.prepend(timerEl);
  }

  timerEl.textContent = '⏱ Waktu: ' + quizTime + ' detik';

  quizTimer = setInterval(() => {
    quizTime--;
    const el = document.getElementById('quizTimer');
    if (el) el.textContent = '⏱ Waktu: ' + quizTime + ' detik';

    if (quizTime <= 0) {
      clearInterval(quizTimer);
      nextQuestion();
    }
  }, 1000);
}

/* ==========================
   CHECK ANSWER
========================== */

function checkAnswer(index) {
  clearInterval(quizTimer);

  const data    = quizQuestions[quizIndex];
  const buttons = document.querySelectorAll('.quiz-option');

  buttons.forEach(btn => { btn.disabled = true; });

  if (index === data.answer) {
    buttons[index].classList.add('bg-green-600');
    quizScore += 5;
    addXP(25);
  } else {
    buttons[index].classList.add('bg-red-600');
    if (buttons[data.answer]) buttons[data.answer].classList.add('bg-green-600');
  }

  const scoreEl = document.getElementById('score');
  if (scoreEl) scoreEl.textContent = quizScore;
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

  const finalXP = quizScore * 10;
  addXP(finalXP);

  if (quizScore >= 16) {          // 16/20 correct = score of 80
    unlockBadge('Quiz Master');
  }

  saveQuizScore(quizScore);

  // Show result in question area
  const questionEl = document.getElementById('question');
  if (questionEl) {
    questionEl.innerHTML = `
      <div class="text-center">
        <h2 class="text-4xl text-cyan-400">Quiz Selesai 🎉</h2>
        <p class="text-2xl mt-5">Nilai: ${quizScore}</p>
        <p class="mt-3">Reward XP: ${finalXP}</p>
        <button onclick="startQuiz()" class="mt-6 bg-cyan-500 px-6 py-3 rounded-xl">
          Ulangi Quiz
        </button>
      </div>`;
  }

  const optionsEl = document.getElementById('options');
  if (optionsEl) optionsEl.innerHTML = '';

  // Remove timer display when quiz is done
  const timerEl = document.getElementById('quizTimer');
  if (timerEl) timerEl.remove();

  // Show summary modal
  try { showQuizSummary(quizScore, finalXP); } catch (e) { /* silent fallback */ }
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

/* ==========================
   QUIZ BADGE (perfect score)
========================== */

function quizAchievement() {
  if (quizScore === 100) {
    unlockBadge('Perfect Cyber');
  }
}
