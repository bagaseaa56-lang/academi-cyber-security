// =====================================
// CYBER SECURITY ACADEMY
// BADGE SYSTEM
// =====================================



const badges=[


{
name:"Network Defender",
icon:"🛡️",
xp:100
},


{
name:"Firewall Master",
icon:"🔥",
xp:500
},


{
name:"Cyber Hunter",
icon:"🎯",
xp:1000
},


{
name:"Ethical Hacker",
icon:"💻",
xp:2000
},


{
name:"Cyber Legend",
icon:"👑",
xp:5000
}


];





function loadBadges(){


let user=
getUserData();



let box=
document.getElementById(
"badgeContainer"
);



if(!box)
return;



let html="";



badges.forEach(
badge=>{


let unlocked=
user.xp>=badge.xp;



html+=`


<div class="badge-card 
${unlocked?"":"badge-lock"}">


<div class="badge-icon">

${badge.icon}

</div>


<h3>

${badge.name}

</h3>


<p>

${badge.xp} XP

</p>


</div>


`;


});



box.innerHTML=html;





function unlockBadge(name){

	let user = getUserData();

	if(!user.badge) user.badge = [];

	if(!user.badge.includes(name)){

		user.badge.push(name);

		saveUserData(user);

		loadBadges();

		try{ alert('📣 Badge unlocked: '+name); }catch(e){}

	}

}
}