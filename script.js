function scrollMemories(){

document.getElementById("memories")
.scrollIntoView({
behavior:"smooth"
});

}




let text = `Dear Sister ❤️

Thank you for being my first friend,
my biggest supporter,
and my forever partner in crime.

No matter how much we fight,
you will always be special to me.

I love you forever 🌸`;



let i=0;


function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,50);

}

}


window.onload=typing;





let memories=[

"Remember our crazy laughs 😂",

"You are my safe place ❤️",

"Thank you for always supporting me 🌸",

"Forever my favourite person ✨",

"Nobody can replace you 💕"

];



function randomMemory(){

let random=
Math.floor(Math.random()*memories.length);


document.getElementById("memoryText")
.innerHTML=memories[random];

}






// floating hearts

setInterval(()=>{


let heart=document.createElement("div");

heart.innerHTML="💗";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="0";

heart.style.fontSize="25px";

heart.style.animation="float 5s linear";


document.body.appendChild(heart);


setTimeout(()=>{

heart.remove();

},5000);


},500);
