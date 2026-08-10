// ======================================================
// CYBER SECURITY ACADEMY PRO
// certificate.js
// ======================================================



// ==========================
// LOAD CERTIFICATE
// ==========================


function loadCertificate(){


let user = getUserData();



let nama =
document.getElementById(
"certNama"
);



let level =
document.getElementById(
"certLevel"
);



let xp =
document.getElementById(
"certXP"
);



let quiz =
document.getElementById(
"certQuiz"
);



let game =
document.getElementById(
"certGame"
);



let badge =
document.getElementById(
"certBadge"
);



let date =
document.getElementById(
"certDate"
);




if(nama){

nama.innerHTML =
user.name;

}



if(level){

level.innerHTML =
getLevelName();

}



if(xp){

xp.innerHTML =
user.xp+" XP";

}



if(quiz){

quiz.innerHTML =
user.quizScore;

}



if(game){

game.innerHTML =
user.gameScore;

}



if(badge){

badge.innerHTML =
user.badge.length;

}



if(date){

date.innerHTML =
new Date()
.toLocaleDateString(
"id-ID"
);

}


}







// ==========================
// CHECK KELULUSAN
// ==========================


function checkCertificate(){



let user =
getUserData();



let status =
document.getElementById(
"certificateStatus"
);



if(!status)
return;



if(
user.quizScore>=80 &&
user.progress>=70
){



status.innerHTML=
`
<div class="text-green-400">

🎓 Sertifikat Aktif

</div>
`;



}

else{


status.innerHTML=
`

<div class="text-red-400">

🔒 Sertifikat Belum Terbuka

<br>

Selesaikan quiz dan materi

</div>

`;



}



}







// ==========================
// DOWNLOAD PDF
// ==========================


function downloadCertificate(){



let element =
document.querySelector(
".certificate"
);



let option={


margin:10,


filename:
"Cyber_Security_Certificate.pdf",


image:
{
type:"jpeg",
quality:0.98
},


html2canvas:
{
scale:2
},


jsPDF:
{
unit:"mm",
format:"a4",
orientation:"landscape"
}


};



html2pdf()

.from(element)

.set(option)

.save();



}







// ==========================
// SHARE CERTIFICATE
// ==========================


function shareCertificate(){



let user =
getUserData();



let text =

`
Saya ${user.name}
telah menyelesaikan

Cyber Security Academy

Level:
${getLevelName()}

XP:
${user.xp}

`;



if(
navigator.share
){


navigator.share({

title:
"Cyber Security Academy",

text:text


});


}

else{


alert(text);


}



}







// ==========================
// AUTO LOAD
// ==========================


document.addEventListener(
"DOMContentLoaded",
()=>{


loadCertificate();


checkCertificate();


});