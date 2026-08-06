/*=====================================
        LOADER
=====================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    // Petit délai pour laisser voir l'animation
    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.remove();

        }, 600);

    }, 800);

});


/*=====================================
      BOUTON RETOUR EN HAUT
=====================================*/

const scrollBtn = document.getElementById("scrollTop");

if (scrollBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            scrollBtn.classList.add("show");

        } else {

            scrollBtn.classList.remove("show");

        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

/*=====================================
        MENU MOBILE
=====================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");

if (menuToggle && navMenu) {

    // Ouvrir / fermer le menu
    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

    // Fermer le menu lorsqu'on clique sur un lien
    document.querySelectorAll("#nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

        });

    });

    // Fermer le menu lorsqu'on clique en dehors
    document.addEventListener("click", (e) => {

        if (
            !navMenu.contains(e.target) &&
            !menuToggle.contains(e.target)
        ) {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

        }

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
function animateCounters() {

    counters.forEach(counter => {

        const target = parseInt(counter.dataset.target);

        let current = 0;

        const increment = Math.max(1, Math.ceil(target / 80));

        function updateCounter() {

            current += increment;

            if (current < target) {

                counter.textContent = current;

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target + "+";

            }

        }

        updateCounter();

    });

}


const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting && !counterStarted){

            animateCounters();

            counterStarted = true;
            
            counterObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.5
});


const stats = document.querySelector("#stats");

if(stats){

    counterObserver.observe(stats);

}
else{

    console.warn("Section #stats introuvable.");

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
/*=====================================
        FORMULAIRE CONTACT
=====================================*/

// Initialisation EmailJS
emailjs.init("eQMZElVi0HZYXKon8");

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const btn = this.querySelector("button");

        const oldText = btn.textContent;

        btn.textContent = "Envoi en cours...";
        btn.disabled = true;

        emailjs.sendForm(

            "service_t55design",
            "template_pj4kt5y",
            this

        ).then(() => {

            alert("✅ Votre message a été envoyé avec succès.");

            this.reset();

        }).catch((error) => {

            console.error(error);

            alert("❌ L'envoi a échoué. Veuillez réessayer.");

        }).finally(() => {

            btn.textContent = oldText;
            btn.disabled = false;

        });

    });

}
function openGallery(images){

    let current = 0;

    const popup = window.open("", "_blank");

    popup.document.write(`
<!DOCTYPE html>
<html lang="fr">
<head>

<meta charset="UTF-8">
<title>Portfolio - T55 Design</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{

background:#0B1120;
height:100vh;
display:flex;
justify-content:center;
align-items:center;
overflow:hidden;
font-family:Arial,sans-serif;

}

.container{

position:relative;
width:90%;
height:90%;

}

img{

width:100%;
height:100%;
object-fit:contain;
transition:.4s;

}

button{

position:absolute;
top:50%;
transform:translateY(-50%);
border:none;
background:rgba(0,0,0,.6);
color:#fff;
font-size:35px;
width:60px;
height:60px;
cursor:pointer;
border-radius:50%;
transition:.3s;

}

button:hover{

background:#00BFFF;

}

.prev{

left:20px;

}

.next{

right:20px;

}

.close{

position:absolute;
top:20px;
right:20px;
width:45px;
height:45px;
font-size:22px;

}

.counter{

position:absolute;
bottom:20px;
left:50%;
transform:translateX(-50%);
color:white;
font-size:18px;

}

</style>

</head>

<body>

<div class="container">

<button class="prev">&#10094;</button>

<img id="galleryImage">

<button class="next">&#10095;</button>

<button class="close">✕</button>

<div class="counter"></div>

</div>

<script>

const images=${JSON.stringify(images)};

let current=0;

const image=document.getElementById("galleryImage");

const counter=document.querySelector(".counter");

function show(){

image.src=images[current];

counter.innerHTML=(current+1)+" / "+images.length;

}

show();

document.querySelector(".next").onclick=()=>{

current=(current+1)%images.length;

show();

}

document.querySelector(".prev").onclick=()=>{

current=(current-1+images.length)%images.length;

show();

}

document.querySelector(".close").onclick=()=>{

window.close();

}

document.onkeydown=(e)=>{

if(e.key==="ArrowRight"){

current=(current+1)%images.length;

show();

}

if(e.key==="ArrowLeft"){

current=(current-1+images.length)%images.length;

show();

}

}

</script>

</body>

</html>

`);
}

/*=====================================
        DARK / LIGHT MODE
=====================================*/

const themeToggle = document.getElementById("themeToggle");

const body = document.body;

// Vérifie si un thème est enregistré
if(localStorage.getItem("theme") === "light"){

    body.classList.add("light");

    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeToggle.innerHTML='<i class="fas fa-sun"></i>';

    }else{

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML='<i class="fas fa-moon"></i>';

    }

});

