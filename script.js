/*=====================================
        LOADER
=====================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

            setTimeout(() => {

                loader.remove();

            },1000);

        },1500);

    }

});


/*=====================================
      BOUTON RETOUR EN HAUT
=====================================*/

const scrollBtn = document.getElementById("scrollTop");

if(scrollBtn){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 400){

            scrollBtn.style.display = "flex";

        }else{

            scrollBtn.style.display = "none";

        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}


/*=====================================
        MENU MOBILE
=====================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");

if(menuToggle && navMenu){

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

    document.querySelectorAll("#nav-menu a").forEach(link=>{

        link.addEventListener("click",()=>{

            navMenu.classList.remove("active");
            document.addEventListener("click",(e)=>{

    if(
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
    ){

        navMenu.classList.remove("active");

    }

});

        });

    });

}


/*=====================================
      ANIMATION AU SCROLL
=====================================*/

const reveals = document.querySelectorAll(
".reveal,.reveal-left,.reveal-right,.reveal-zoom"
);

function reveal(){

    const trigger = window.innerHeight - 120;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",()=>{

    requestAnimationFrame(reveal);

});

reveal();


/*=====================================
          COMPTEURS
=====================================*/


const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function animateCounters(){

    counters.forEach(counter=>{

        const target = Number(counter.dataset.target);
        let count = 0;

        const update = ()=>{

            count += target / 100;

            if(count < target){

                counter.innerText = Math.floor(count);

                requestAnimationFrame(update);

            }else{

                counter.innerText = target + "+";

            }

        };

        update();

    });

}


const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting && !counterStarted){

            animateCounters();

            counterStarted = true;

        }

    });

},{
    threshold:0.5
});


const stats = document.querySelector("#stats");

if(stats){

    counterObserver.observe(stats);

}



/*=====================================
      ANIMATION DES BARRES
=====================================*/

const bars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

    entry.target.style.animationPlayState = "running";

    entry.target.classList.add("show");

}
    });

},{
    threshold:0.4
});

bars.forEach(bar=>{

    bar.style.animationPlayState = "paused";

    observer.observe(bar);

});