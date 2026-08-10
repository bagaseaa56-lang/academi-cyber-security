/* =====================================
   CYBER SECURITY ACADEMY PRO
   QUIZ SYSTEM
===================================== */


/* ==========================
   QUIZ VARIABLE
========================== */


let quizQuestions=[];

let quizIndex=0;

let quizScore=0;

let quizTimer;

let quizTime=20;

let quizFinished=false;




/* ==========================
   START QUIZ
========================== */


function startQuiz(){


quizQuestions=[...quizData];


// random soal

quizQuestions.sort(
()=>Math.random()-0.5
);



quizIndex=0;

quizScore=0;

quizFinished=false;


document
.getElementById("score")
.innerHTML=0;



showQuestion();



}





/* ==========================
   SHOW QUESTION
========================== */


function showQuestion(){



clearInterval(quizTimer);



if(quizIndex>=quizQuestions.length){


finishQuiz();

return;


}



let data=
quizQuestions[quizIndex];



document
.getElementById("questionNumber")
.innerHTML=
quizIndex+1;



document
.getElementById("question")
.innerHTML=
data.question;



let html="";



data.options.forEach(
(option,index)=>{


html+=`

<button

class="
quiz-option
w-full
bg-slate-700
p-4
rounded-xl
text-left
hover:bg-cyan-600
transition
"

onclick="
checkAnswer(${index})
">


${String.fromCharCode(65+index)}.
${option}


</button>


`;


});



document
.getElementById("options")
.innerHTML=html;



startTimer();



}


/* ==========================
   QUIZ SUMMARY MODAL
========================== */

function showQuizSummary(score, xp){

   // update storage/UI first
   try{ if(typeof loadDashboard==='function') loadDashboard(); }catch(e){}
   try{ if(typeof checkCertificate==='function') checkCertificate(); }catch(e){}

   const modal = document.getElementById('quizSummaryModal');
   if(!modal) return;

   const s = document.getElementById('modalScore');
   const x = document.getElementById('modalXP');
   if(s) s.innerText = score;
   if(x) x.innerText = xp;

   modal.classList.remove('hidden');

   // animate card in
   const card = document.getElementById('quizSummaryCard');
   if(card){
      // start from small/transparent (classes already set), then animate to full
      setTimeout(()=>{
         card.classList.remove('scale-95');
         card.classList.remove('opacity-0');
         card.classList.add('scale-100');
         card.classList.add('opacity-100');
      },10);
   }

}

function closeQuizSummary(){
   const modal = document.getElementById('quizSummaryModal');
   const card = document.getElementById('quizSummaryCard');
   if(card){
      // animate out then hide
      card.classList.remove('scale-100');
      card.classList.remove('opacity-100');
      card.classList.add('scale-95');
      card.classList.add('opacity-0');
      setTimeout(()=>{ if(modal) modal.classList.add('hidden'); }, 250);
   } else {
      if(modal) modal.classList.add('hidden');
   }
}

// attach modal button handlers if elements exist
document.addEventListener('DOMContentLoaded', ()=>{
   const closeBtn = document.getElementById('modalClose');
   const retryBtn = document.getElementById('modalRetry');
   const dashBtn = document.getElementById('modalDashboard');

   if(closeBtn) closeBtn.addEventListener('click', ()=>{ closeQuizSummary(); });
   if(retryBtn) retryBtn.addEventListener('click', ()=>{ closeQuizSummary(); startQuiz(); });
   if(dashBtn) dashBtn.addEventListener('click', ()=>{ closeQuizSummary(); openMenu('home'); });

});





/* ==========================
   TIMER
========================== */


function startTimer(){


quizTime=20;



let timerText=document
.createElement("div");


timerText.id="timer";

timerText.className=
"text-red-400 font-bold mt-5";



let container=
document.getElementById("quiz");


if(!document.getElementById("timer")){

container.prepend(timerText);

}



quizTimer=setInterval(()=>{


quizTime--;



document
.getElementById("timer")
.innerHTML=
"⏱ Waktu : "+quizTime+" detik";



if(quizTime<=0){


clearInterval(quizTimer);


nextQuestion();


}


},1000);


}





/* ==========================
   CHECK ANSWER
========================== */


function checkAnswer(index){



clearInterval(quizTimer);



let data=
quizQuestions[quizIndex];



let buttons=
document.querySelectorAll(
".quiz-option"
);



buttons.forEach(btn=>{

btn.disabled=true;

});



if(index===data.answer){



buttons[index]
.classList.add(
"bg-green-600"
);



quizScore+=5;


addXP(25);



}
else{


buttons[index]
.classList.add(
"bg-red-600"
);



buttons[data.answer]
.classList.add(
"bg-green-600"
);



}



document
.getElementById("score")
.innerHTML=
quizScore;



}




/* ==========================
   NEXT QUESTION
========================== */


function nextQuestion(){


quizIndex++;


showQuestion();


}




/* ==========================
   FINISH QUIZ
========================== */


function finishQuiz(){



quizFinished=true;



clearInterval(quizTimer);



let finalXP=
quizScore*10;



addXP(finalXP);



if(quizScore>=80){


unlockBadge(
"Quiz Master"
);


}



document
.getElementById("question")
.innerHTML=`

<div class="text-center">


<h2 class="text-4xl text-cyan-400">

Quiz Selesai 🎉

</h2>


<p class="text-2xl mt-5">

Nilai :
${quizScore}

</p>


<p class="mt-3">

Reward XP :
${finalXP}

</p>


<button

onclick="startQuiz()"

class="
mt-6
bg-cyan-500
px-6
py-3
rounded-xl
">


Ulangi Quiz


</button>


</div>

`;



document
.getElementById("options")
.innerHTML="";




// simpan nilai quiz ke storage ketika selesai
saveQuizScore(quizScore);
// tampilkan modal summary (visual) dan perbarui dashboard
try{ showQuizSummary(quizScore, finalXP); }catch(e){ /* fallback silent */ }
}



/* ==========================
   QUIZ BADGE
========================== */


function quizAchievement(){


if(quizScore===100){


unlockBadge(
"Perfect Cyber"
);


}



}
