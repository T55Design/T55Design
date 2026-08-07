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

/*=====================================
        DARK / LIGHT MODE
=====================================*/

const themeToggle = document.getElementById("themeToggle");

const body = document.body;


if(localStorage.getItem("theme") === "light"){

    body.classList.add("light");

    if(themeToggle){
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

}


if(themeToggle){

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

}
/*=====================================
      CHANGEMENT AUTOMATIQUE PHOTO HERO
=====================================*/

const heroPhoto = document.getElementById("heroPhoto");

if(heroPhoto){

    const photos = [
        "images/T55_Design.png",
        "images/2026_07_09_07_42_IMG_5287.PNG"
    ];

    let index = 0;

    setInterval(()=>{

        index++;

        if(index >= photos.length){
            index = 0;
        }

        console.log("Nouvelle image :", photos[index]);

        heroPhoto.style.opacity = 0;

setTimeout(()=>{

heroPhoto.src = photos[index];

heroPhoto.style.opacity = 1;

},400);

    },4000);

}
/*=====================================
      LANGUAGE TOGGLE
=====================================*/

const langToggle = document.getElementById("lang-toggle");

let currentLang = localStorage.getItem("language") || "fr";

function changeLanguage(lang){

    document.querySelectorAll("[data-fr]").forEach(element=>{

if(element.id !== "job-title"){

    element.childNodes[element.childNodes.length-1].textContent = element.dataset[lang];

}

    });
 setTimeout(()=>{
        animateTitle(lang);
    },1200);

    currentLang = lang;

    localStorage.setItem("language", lang);


    if(langToggle){

        langToggle.textContent = lang === "fr"
        ? "🇫🇷 FR"
        : "🇬🇧 EN";

    }

}
function animateTitle(lang){

    const title = document.getElementById("job-title");

    if(!title) return;


    const text = title.dataset[lang];

    const words = text.split("•").map(word => word.trim());


    title.innerHTML = "";


    words.forEach((word,index)=>{

        const span = document.createElement("span");

        span.textContent = word;

        span.style.display="inline-block";


        span.style.animation =
`wordAppear 1.5s cubic-bezier(.22,1,.36,1) forwards ${index * 1.5}s`;

        title.appendChild(span);


        if(index < words.length - 1){

            title.appendChild(
                document.createTextNode(" • ")
            );

        }

    });

}

changeLanguage(currentLang);
animateTitle(currentLang);


if(langToggle){

    langToggle.addEventListener("click",()=>{

        changeLanguage(currentLang === "fr" ? "en" : "fr");

    });

}

function changeGallery(){

    let galleryFR = [
        'images/CHARTE GRAPHIQUE T55 PRO.PNG',
        'images/charte-iluminar.jpeg',
        'images/CHARTE3.png',
        'images/CHARTE4.png'
    ];

    let galleryEN = [
        'images/T55 BRAND GUIDELINES.PNG',
        'images/ILUMINAR BRAND GUIDELINE.JPEG',
        'images/BRAND3.png',
        'images/BRAND4.png'
    ];

    if(currentLang === "en"){
        openGallery(galleryEN);
    }else{
        openGallery(galleryFR);
    }

}

/*=====================================
      CHANGEMENT AUTOMATIQUE PHOTO PROJET
=====================================*/

let galleryImages = [];
let currentIndex = 0;


function openGallery(images){

    galleryImages = images;
    currentIndex = 0;

    showGalleryImage();

    document.getElementById("imageModal").style.display = "flex";

}


function showGalleryImage(){

    document.getElementById("modalImage").src = galleryImages[currentIndex];

}


function nextImage(){

    currentIndex++;

    if(currentIndex >= galleryImages.length){
        currentIndex = 0;
    }

    showGalleryImage();

}


function prevImage(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = galleryImages.length - 1;
    }

    showGalleryImage();

}


function closeImage(){

    document.getElementById("imageModal").style.display = "none";

}


// boutons
document.getElementById("nextBtn").onclick = nextImage;
document.getElementById("prevBtn").onclick = prevImage;


// fermeture en cliquant dehors
window.onclick = function(event){

    const modal = document.getElementById("imageModal");

    if(event.target === modal){

        closeImage();

    }

}


