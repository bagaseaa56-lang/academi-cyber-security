// ======================================================
// CYBER SECURITY ACADEMY PRO
// animation.js
// ======================================================



// ==========================
// SPLASH SCREEN
// ==========================


let loading=0;


let loaderInterval =
setInterval(()=>{


loading+=5;



let bar =
document.getElementById(
"loadingBar"
);



if(bar){


bar.style.width=
loading+"%";


}



if(loading>=100){


clearInterval(
loaderInterval
);



setTimeout(()=>{


let loader =
document.getElementById(
"loader"
);



if(loader){


loader.style.opacity="0";


setTimeout(()=>{


loader.remove();


},500);


}



},500);



}



},100);







// ==========================
// PAGE TRANSITION
// ==========================


function showPage(id){



let pages =
document.querySelectorAll(
"section"
);



pages.forEach(
page=>{


page.classList.add(
"hidden"
);


});



let target =
document.getElementById(id);



if(target){


target.classList.remove(
"hidden"
);



target.classList.add(
"fade-in"
);



}



}







// ==========================
// CYBER PARTICLE
// ==========================


function createParticles(){



let container =
document.createElement(
"div"
);



container.id=
"particles";



document.body.appendChild(
container
);



for(
let i=0;
i<80;
i++
){



let p =
document.createElement(
"span"
);



p.className=
"particle";



p.style.left=
Math.random()*100+"%";



p.style.animationDelay=
Math.random()*5+"s";



p.style.animationDuration=
(
3+
Math.random()*5
)
+"s";



container.appendChild(
p
);



}



}





// ==========================
// AUTO START
// ==========================


document.addEventListener(
"DOMContentLoaded",
()=>{


createParticles();


});