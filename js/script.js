z/* ==========================================
   KidVerse Play School
   Developed by AISHWARYA K
   SEA College of Engineering
========================================== */

// ================= LOADER =================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1800);

});

// ================= LIVE CLOCK =================

function updateClock(){

    const clock = document.getElementById("clock");

    if(!clock) return;

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

// ================= DARK MODE =================

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){

    darkBtn.onclick = ()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            darkBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

        }

        else{

            darkBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

        }

    }

}

// ================= STICKY NAVBAR =================

const nav=document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        nav.style.boxShadow="0 10px 25px rgba(0,0,0,.15)";

    }

    else{

        nav.style.boxShadow="none";

    }

});

// ================= COUNTER =================

function animateCounter(id,target){

    const counter=document.getElementById(id);

    if(!counter) return;

    let count=0;

    let speed=Math.ceil(target/100);

    const interval=setInterval(()=>{

        count+=speed;

        if(count>=target){

            count=target;

            clearInterval(interval);

        }

        counter.innerHTML=count+"+";

    },20);

}

animateCounter("kids",500);
animateCounter("teacher",30);
animateCounter("room",25);
animateCounter("award",20);

// ================= SCROLL TO TOP =================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="25px";
topBtn.style.right="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.cursor="pointer";
topBtn.style.fontSize="22px";
topBtn.style.display="none";
topBtn.style.background="#ff6b6b";
topBtn.style.color="white";
topBtn.style.boxShadow="0 8px 20px rgba(0,0,0,.2)";
topBtn.style.zIndex="1000";

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ================= RANDOM QUOTES =================

const quotes=[

"Every child is a different kind of flower.",

"Learning is fun at KidVerse!",

"Play • Learn • Grow",

"Children first, always.",

"Where little dreams begin."

];

function randomQuote(){

    let quote=document.getElementById("quote");

    if(!quote) return;

    const index=Math.floor(Math.random()*quotes.length);

    quote.innerHTML=quotes[index];

}

setInterval(randomQuote,5000);

// ================= SIMPLE CONFETTI =================
function showConfetti(){

    for(let i=0;i<120;i++){

        let dot=document.createElement("div");

        dot.style.position="fixed";
        dot.style.width="8px";
        dot.style.height="8px";
        dot.style.left=Math.random()*100+"vw";
        dot.style.top="-20px";
        dot.style.background=`hsl(${Math.random()*360},100%,50%)`;
        dot.style.borderRadius="50%";
        dot.style.zIndex="9999";

        document.body.appendChild(dot);

        let y=0;

        const fall=setInterval(()=>{

            y+=6;

            dot.style.top=y+"px";

            if(y>window.innerHeight){

                clearInterval(fall);

                dot.remove();

            }

        },20);

    }

}

console.log("🌈 KidVerse Loaded Successfully");

// ================= GALLERY FILTER =================

function filterGallery(category){

    let cards=document.querySelectorAll(".gallery-card");

    cards.forEach(card=>{

        if(category==="all" || card.classList.contains(category)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

}

// ================= GALLERY POPUP =================

const galleryImages=document.querySelectorAll(".gallery-card img");

if(galleryImages.length>0){

    galleryImages.forEach(img=>{

        img.onclick=function(){

            const popup=document.getElementById("imagePopup");
            const popupImage=document.getElementById("popupImage");

            if(popup && popupImage){

                popup.style.display="flex";
                popupImage.src=this.src;

            }

        };

    });

}

const popup=document.getElementById("imagePopup");

if(popup){

    popup.onclick=function(){

        this.style.display="none";

    };

}
function animateValue(id, endValue, suffix = "") {

    const element = document.getElementById(id);
    if (!element) return;

    let startValue = 0;
    const duration = 2000;
    const stepTime = 20;
    const increment = endValue / (duration / stepTime);

    const timer = setInterval(() => {
        startValue += increment;

        if (startValue >= endValue) {
            startValue = endValue;
            clearInterval(timer);
        }

        element.textContent = Math.floor(startValue) + suffix;

    }, stepTime);
}

window.addEventListener("load", () => {
    animateValue("studentsCount", 500, "+");
    animateValue("teachersCount", 30, "+");
    animateValue("classCount", 25, "+");
    animateValue("ratingCount", 5, "★");
});

// ================= MOBILE MENU =================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle){

menuToggle.onclick = function(){

navLinks.classList.toggle("active");

}

}