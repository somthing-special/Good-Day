// ==========================
// Flower Wishes
// ==========================

const wishes = [

{
title:"🌹 Red Rose",
text:"Good Morning Fariha ❤️<br><br>Just like this beautiful rose, may your life always bloom with happiness, peace and love."
},

{
title:"🌷 Pink Tulip",
text:"You make ordinary mornings feel extraordinary. Thank you for being such a wonderful person."
},

{
title:"🌻 Sunflower",
text:"Always keep smiling because your smile shines brighter than the morning sun. ☀️"
},

{
title:"🤍 White Lily",
text:"May your heart always stay pure, peaceful and surrounded by endless happiness."
},

{
title:"💜 Lavender",
text:"No matter where life takes us, you'll always have a special place in my heart. ❤️"
}

];

// ==========================
// Popup
// ==========================

const popup=document.getElementById("popup");
const title=document.getElementById("wishTitle");
const text=document.getElementById("wishText");

function showWish(id){

popup.classList.add("show");

title.innerHTML=wishes[id-1].title;

text.innerHTML=wishes[id-1].text;

}

function closeWish(){

popup.classList.remove("show");

}

window.onclick=function(e){

if(e.target==popup){

closeWish();

}

}

// ==========================
// Smooth Scroll
// ==========================

const btn=document.querySelector(".start-btn");

if(btn){

btn.addEventListener("click",function(e){

e.preventDefault();

document.querySelector("#bouquets").scrollIntoView({

behavior:"smooth"

});

});

}

// ==========================
// Floating Hearts
// ==========================

function heart(){

const h=document.createElement("span");

h.innerHTML="❤️";

h.style.position="fixed";

h.style.left=Math.random()*100+"vw";

h.style.top="-30px";

h.style.fontSize=(15+Math.random()*20)+"px";

h.style.opacity=.8;

h.style.pointerEvents="none";

h.style.zIndex="999";

document.body.appendChild(h);

let y=-30;

const speed=1+Math.random()*2;

const drift=(Math.random()-.5)*2;

function animate(){

y+=speed;

h.style.top=y+"px";

h.style.left=(parseFloat(h.style.left)+drift)+"px";

if(y<window.innerHeight+40){

requestAnimationFrame(animate);

}else{

h.remove();

}

}

animate();

}

setInterval(heart,700);

// ==========================
// Bouquet Animation
// ==========================

document.querySelectorAll(".bouquet-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});

// ==========================
// Auto Greeting
// ==========================

window.onload=function(){

setTimeout(()=>{

console.log("Good Morning Fariha ❤️");

},1000);

};

// ==========================
// Background Music
// ==========================

const music=document.getElementById("bgMusic");

document.body.addEventListener("click",()=>{

if(music){

music.play().catch(()=>{});

}

},{once:true});

console.log("Website Loaded Successfully ❤️");