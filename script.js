//==============================
// Navbar هنگام اسکرول
//==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

//==============================
// شمارنده آمار
//==============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target = +counter.dataset.target;

        const count = +counter.innerText;

        const speed = target / 120;

        if (count < target) {

            counter.innerText = Math.ceil(count + speed);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

//==============================
// محاسبه BMI
//==============================

const btn = document.getElementById("calculate");

if (btn) {

    btn.onclick = () => {

        const h = document.getElementById("height").value / 100;

        const w = document.getElementById("weight").value;

        const result = document.getElementById("result");

        if (!h || !w) {

            result.innerHTML = "اطلاعات را وارد کنید";

            return;

        }

        let bmi = (w / (h * h)).toFixed(1);

        result.innerHTML = "BMI : " + bmi;

    };

}

/*=========================================
        SCROLL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});


/*=========================================
        HERO PARALLAX
=========================================*/

window.addEventListener("mousemove",(e)=>{

    const hero=document.querySelector(".hero");

    const x=(window.innerWidth/2-e.pageX)/40;

    const y=(window.innerHeight/2-e.pageY)/40;

    hero.style.backgroundPosition=`${x}px ${y}px`;

});


/*=========================================
        BUTTON RIPPLE
=========================================*/

document.querySelectorAll("button,.red,.plan-btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});


/*=========================================
        AUTO CHANGE HEADER
=========================================*/

window.addEventListener("scroll",()=>{

let header=document.querySelector("header");

if(window.scrollY>150){

header.style.background="rgba(0,0,0,.92)";

header.style.backdropFilter="blur(25px)";

}else{

header.style.background="rgba(0,0,0,.35)";

}

});


/*=========================================
        SCROLL TO TOP
=========================================*/

const topBtn=document.createElement("div");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*==============================
        LOADER
==============================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").classList.add("loader-hide");

},2300);

});


/*==================================
        CUSTOM CURSOR
==================================*/

const cursor = document.querySelector(".cursor");
const cursor2 = document.querySelector(".cursor2");

window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursor2.style.left = e.clientX + "px";
    cursor2.style.top = e.clientY + "px";

});

document.querySelectorAll("a,button,.plan-card,.feature-card,.result-card").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor2.classList.add("cursor-hover");

    });

    item.addEventListener("mouseleave", () => {

        cursor2.classList.remove("cursor-hover");

    });

});

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(() => {

            loader.classList.add("loader-hide");

        }, 2300);

    }

});




const items = document.querySelectorAll("section, .plan-card, .plan-box, .free-card");


const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}


});


},{

threshold:0.15

});



items.forEach(item=>{

observer.observe(item);

});
