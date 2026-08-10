/* =====================================
   CYBER SECURITY ACADEMY PRO
   LEADERBOARD SYSTEM
===================================== */


/* ==========================
   UPDATE RANKING
========================== */

function updateLeaderboard(){
  let users = getLeaderboard();
  users.sort((a,b)=> b.xp - a.xp);
  localStorage.setItem("leaderboard", JSON.stringify(users));
  displayLeaderboard();
}


/* ==========================
   DISPLAY
========================== */

function displayLeaderboard(){
  const box = document.getElementById("leaderboard");
  if(!box) return;

  let users = JSON.parse(localStorage.getItem("leaderboard")) || [];

  let html = "";
  users.slice(0,10).forEach((item,index)=>{
    let medal = '';
    if(index===0) medal = '🥇';
    else if(index===1) medal = '🥈';
    else if(index===2) medal = '🥉';

    html += `\n<div class="cyber-card flex justify-between items-center">\n  <div>\n    <h2 class="text-xl font-bold">\n      ${medal} #${index+1} ${item.name}\n    </h2>\n    <p>\n      Level : ${item.level}\n    </p>\n  </div>\n  <div>\n    <span class="text-cyan-400 text-2xl font-bold">\n      ${item.xp} XP\n    </span>\n  </div>\n</div>\n`;
  });

  box.innerHTML = html;
}


/* ==========================
   GET USER RANK
========================== */

function getUserRank(){
  let users = getLeaderboard();
  users.sort((a,b)=> b.xp - a.xp);

  const currentUser = getUserData();
  const rank = users.findIndex(item => item.name === (currentUser && currentUser.name));

  const el = document.getElementById("ranking");
  if(el) el.innerHTML = "#" + (rank+1);
}


/* ==========================
   AUTO UPDATE
========================== */

setInterval(()=>{
  const currentUser = getUserData();
  if(currentUser && currentUser.name){
    saveUserData(currentUser);
    updateLeaderboard();
    getUserRank();
  }

},5000);
