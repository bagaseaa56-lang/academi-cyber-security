/* =====================================
   CYBER SECURITY ACADEMY PRO
   GAME SYSTEM
===================================== */


/* ==========================
   GAME DATA
========================== */


let gameScore = 0;

let gameLife = 3;



const gameReward={

password:100,

phishing:150,

firewall:200,

network:250

};



/* ==========================
   OPEN GAME
========================== */


function playGame(type){


gameScore=0;

gameLife=3;


switch(type){


case "password":

passwordGame();

break;


case "phishing":

phishingGame();

break;


case "firewall":

firewallGame();

break;


case "network":

networkGame();

break;


}



}





/* ==========================
   PASSWORD MASTER
========================== */


function passwordGame(){



let answer=
prompt(

"🔐 PASSWORD MASTER\n\nBuat password kuat:\n\nMinimal 8 karakter + angka + simbol"

);



let score=0;



if(answer.length>=8)

score+=50;



if(/[0-9]/.test(answer))

score+=25;



if(/[^A-Za-z0-9]/.test(answer))

score+=25;



if(score>=75){


winGame(
"Password kuat!",
100
);



}

else{


loseGame(
"Password terlalu lemah"
);


}



}






/* ==========================
   PHISHING HUNTER
========================== */


function phishingGame(){



let answer=
confirm(

"🎣 PHISHING DETECTOR\n\n\nEmail:\n\n'Anda menang hadiah iPhone, klik link sekarang!'\n\nApakah ini phishing?"

);



if(answer){


winGame(

"Berhasil mendeteksi phishing!",

150

);


}

else{


loseGame(

"Email phishing terlewat!"

);


}


}






/* ==========================
   FIREWALL DEFENSE
========================== */


function firewallGame(){



let attack=
[
"Malware",
"User Normal",
"DDoS",
"Admin Login"
];



let random=
attack[
Math.floor(
Math.random()*attack.length
)
];



let block=
confirm(

"🛡 FIREWALL DEFENSE\n\nTraffic masuk:\n\n"
+random+
"\n\nBlokir?"

);



if(
(random==="Malware" ||
random==="DDoS")
&&
block
){


winGame(

"Serangan berhasil diblokir!",

200

);


}

else if(
random==="User Normal"
&&
!block
){


winGame(

"Akses normal diterima!",

200

);


}

else{


loseGame(

"Keputusan firewall salah!"

);


}



}






/* ==========================
   NETWORK PUZZLE
========================== */


function networkGame(){



let question=prompt(

"🌐 NETWORK PUZZLE\n\nUrutkan keamanan jaringan:\n\n"
+
"A. Router\n"
+
"B. Firewall\n"
+
"C. Client\n\n"
+
"Jawaban contoh: C-A-B"

);



if(question==="C-A-B"){

winGame(

"Topologi jaringan benar!",

250

);


}

else{


loseGame(

"Konfigurasi salah"

);


}


}






/* ==========================
   GAME WIN
========================== */


function winGame(message,reward){



playSound(
"successSound"
);



addXP(reward);



user.badge++;



unlockBadge(
"Game Champion"
);



alert(

"🎉 MENANG!\n\n"+
message+
"\n\n+"+
reward+
" XP"

);



}





/* ==========================
   GAME LOSE
========================== */


function loseGame(message){



gameLife--;



if(gameLife<=0){


alert(

"💀 GAME OVER\n\n"+
message

);



}

else{


alert(

"❌ Salah!\n\nNyawa tersisa : "
+
gameLife

);


}


}





/* ==========================
   GAME SCORE
========================== */


function addGameScore(value){


gameScore+=value;


document
.getElementById(
"gameScore"
)
.innerHTML=
gameScore;


}