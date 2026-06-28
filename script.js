document.addEventListener("DOMContentLoaded",()=>{
const passwordScreen=document.getElementById("password-screen");
const introScreen=document.getElementById("intro-screen");
const passwordInput=document.getElementById("passwordInput");
const unlockBtn=document.getElementById("unlockBtn");
const introText=document.getElementById("introText");
const beginJourney=document.getElementById("beginJourney");
const hearts=document.getElementById("hearts-container");
const stars=document.getElementById("shooting-stars");
const bgMusic=document.getElementById("bgMusic");
const error=document.getElementById("errorMessage");
const PASSWORD="Jaanu";
const message=`Hi Jaanu ❤️

If you're reading this...

it means you unlocked the little universe I created only for you.

Every page after this holds a memory, a promise and a piece of my heart.

I love you. ❤️`;
let idx=0;
unlockBtn.onclick=()=>{
 if(passwordInput.value.trim()!==PASSWORD){error.textContent="Wrong Password ❤️";return;}
 passwordScreen.classList.remove("active");
 introScreen.classList.add("active");
 type();
 heartsLoop();
 starsLoop();
 document.addEventListener("click",()=>bgMusic.play().catch(()=>{}),{once:true});
};
passwordInput.addEventListener("keydown",e=>{if(e.key==="Enter")unlockBtn.click();});
function type(){
 if(idx<message.length){
  introText.innerHTML+=message[idx]==="\n"?"<br>":message[idx];
  idx++;setTimeout(type,35);
 }else beginJourney.style.display="inline-block";
}
function heartsLoop(){setInterval(()=>{let h=document.createElement("div");h.className="heart";h.innerHTML="❤";h.style.left=Math.random()*100+"vw";h.style.animationDuration=(5+Math.random()*5)+"s";hearts.appendChild(h);setTimeout(()=>h.remove(),10000);},350);}
function starsLoop(){setInterval(()=>{let s=document.createElement("span");s.className="shooting-star";s.style.left=Math.random()*window.innerWidth+"px";s.style.top=Math.random()*250+"px";stars.appendChild(s);setTimeout(()=>s.remove(),2000);},1200);}
beginJourney.onclick=()=>location.href="day1.html";
});