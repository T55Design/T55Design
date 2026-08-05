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