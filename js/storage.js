// ======================================================
// CYBER SECURITY ACADEMY PRO
// storage.js
// ======================================================


// ==========================
// STORAGE KEY
// ==========================


const STORAGE = {


USER:"cyberUser",

DATABASE:"cyberDatabase",

NAME:"namaSiswa",

PROGRESS:"progress",

XP:"xp",

LEVEL:"level",

QUIZ:"quizScore",

GAME:"gameScore",

BADGE:"badge",

ACHIEVEMENT:"achievement",

THEME:"theme"


};




// ==========================
// USER OBJECT
// ==========================


function defaultUser(){


return {


name:"",

role:"siswa",

xp:0,

level:1,

quizScore:0,

gameScore:0,

progress:0,

badge:[],

achievement:[],

date:new Date()
.toLocaleDateString()


};


}




// ==========================
// SAVE USER
// ==========================


function saveUserData(data){


localStorage.setItem(

STORAGE.USER,

JSON.stringify(data)

);



updateDatabase(data);


}





// ==========================
// GET USER
// ==========================


function getUserData(){


let data =
localStorage.getItem(
STORAGE.USER
);



if(data){

return JSON.parse(data);

}



return defaultUser();



}





// ==========================
// LOGIN USER
// ==========================


function saveUser(nama){


let user=getUserData();


user.name=nama;


saveUserData(user);


localStorage.setItem(

STORAGE.NAME,

nama

);


}





function getUser(){


return localStorage.getItem(
STORAGE.NAME
) || "";

}




// ==========================
// XP SYSTEM
// ==========================


function addXP(value){


let user=getUserData();



user.xp += value;



if(user.xp<500){

user.level=1;

}

else if(user.xp<1000){

user.level=2;

}

else if(user.xp<2000){

user.level=3;

}

else if(user.xp<3500){

user.level=4;

}

else if(user.xp<5000){

user.level=5;

}

else{

user.level=6;

}



saveUserData(user);



loadDashboard();



}





function getXP(){


return getUserData().xp;


}





// ==========================
// PROGRESS
// ==========================


function saveProgress(value){


let user=getUserData();


user.progress=value;


if(user.progress>100){

user.progress=100;

}


saveUserData(user);



}




function getProgress(){


return getUserData().progress;


}





function addProgress(value){


let total=
getProgress()+value;


saveProgress(total);


}





// also set login card name if present
let loginNama = document.getElementById("loginNamaSiswa");
if(loginNama) {
	const u = getUserData();
	loginNama.innerHTML = u.name || "";
}
// ==========================
// QUIZ
// ==========================


function saveQuizScore(score){


let user=getUserData();


user.quizScore=score;


saveUserData(user);


}




function getQuizScore(){


return getUserData()
.quizScore || 0;


}





// ==========================
// GAME SCORE
// ==========================


function saveGameScore(score){


let user=getUserData();


user.gameScore=score;


saveUserData(user);


}




function getGameScore(){


return getUserData()
.gameScore || 0;


}





// ==========================
// BADGE
// ==========================


function addBadge(name){


let user=getUserData();



if(!user.badge.includes(name)){


user.badge.push(name);


}



saveUserData(user);


}





function getBadge(){


return getUserData()
.badge || [];


}





// ==========================
// ACHIEVEMENT
// ==========================


function addAchievement(name){


let user=getUserData();



if(!user.achievement.includes(name)){


user.achievement.push(name);


}



saveUserData(user);


}





// ==========================
// LEVEL NAME
// ==========================


function getLevelName(){


let level=
getUserData().level;



const levelName={


1:"Cyber Rookie",

2:"Security Student",

3:"Network Defender",

4:"Ethical Hacker",

5:"Cyber Specialist",

6:"Cyber Master"


};



return levelName[level];


}





// ==========================
// LEADERBOARD DATABASE
// ==========================


function updateDatabase(user){


let database=
JSON.parse(

localStorage.getItem(
STORAGE.DATABASE

)

)
|| [];



let index=
database.findIndex(

item=>

item.name===user.name

);



if(index>=0){


database[index]=user;


}

else{


database.push(user);


}



database.sort(

(a,b)=>

b.xp-a.xp

);



localStorage.setItem(

STORAGE.DATABASE,

JSON.stringify(database)

);



}




function getLeaderboard(){


return JSON.parse(

localStorage.getItem(
STORAGE.DATABASE

)

)
|| [];



}





// ==========================
// THEME
// ==========================


function saveTheme(theme){


localStorage.setItem(

STORAGE.THEME,

theme

);


}




function getTheme(){


return localStorage.getItem(
STORAGE.THEME
)
||
"dark";


}





// ==========================
// DASHBOARD LOAD
// ==========================


function loadDashboard(){


let user=
getUserData();



let nama=
document.getElementById(
"namaSiswa"
);



if(nama){

nama.innerHTML=user.name;


}



let xp=
document.getElementById(
"xp"
);



if(xp){

xp.innerHTML=user.xp;


}

	// update large stat card if present
	let xpLarge = document.getElementById("xpLarge");
	if(xpLarge) xpLarge.innerHTML = user.xp;




let level=
document.getElementById(
"level"
);



if(level){

level.innerHTML=
getLevelName();


}

	let levelLarge = document.getElementById("levelLarge");
	if(levelLarge) levelLarge.innerHTML = getLevelName();




let badge=
document.getElementById(
"badge"
);



if(badge){

badge.innerHTML=
user.badge.length;


}

	let badgeLarge = document.getElementById("badgeLarge");
	if(badgeLarge) badgeLarge.innerHTML = user.badge.length;




let progress=
document.getElementById(
"xpProgress"
);



if(progress){


progress.style.width=
(user.xp/50)+"%";


}

	// profile progress bar
	let profileProgress = document.getElementById("profileXpProgress");
	if(profileProgress) profileProgress.style.width = (user.xp/50) + "%";



}




// ==========================
// EXPORT DATA
// ==========================


function exportData(){


let data=
JSON.stringify(
getUserData(),
null,
4
);



let file=
new Blob(
[data],
{
type:"application/json"
}
);



let link=
document.createElement("a");


link.href=
URL.createObjectURL(file);


link.download=
"CyberAcademy_Profile.json";


link.click();



}





// ==========================
// RESET
// ==========================


function resetAllData(){


localStorage.clear();


location.reload();


}
function getLevelName(){


let user=
getUserData();



if(user.xp>=5000)

return "Cyber Legend";


if(user.xp>=2000)

return "Ethical Hacker";


if(user.xp>=1000)

return "Cyber Hunter";


if(user.xp>=500)

return "Firewall Master";


return "Cyber Rookie";


}