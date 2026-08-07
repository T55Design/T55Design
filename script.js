/* =========================================================
        @T55 DESIGN PORTFOLIO
        SCRIPT.JS
        VERSION MOBILE OPTIMISÉE
========================================================= */


/* =========================================================
        1. INITIALISATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 @T55 Design Portfolio chargé");



    /* =====================================================
            2. LOADER
    ===================================================== */

    const loader = document.getElementById("loader");

    if (loader) {

        window.addEventListener("load", () => {

            setTimeout(() => {

                loader.style.opacity = "0";
                loader.style.visibility = "hidden";
                loader.style.pointerEvents = "none";

                setTimeout(() => {

                    if (loader && loader.parentNode) {
                        loader.remove();
                    }

                }, 700);

            }, 800);

        });

    }



    /* =====================================================
            3. BOUTON RETOUR EN HAUT
    ===================================================== */

    const scrollBtn = document.getElementById("scrollTop");

    if (scrollBtn) {

        function updateScrollButton() {

            if (window.scrollY > 400) {

                scrollBtn.classList.add("show");

            } else {

                scrollBtn.classList.remove("show");

            }

        }

        window.addEventListener(
            "scroll",
            updateScrollButton,
            { passive: true }
        );

        updateScrollButton();


        scrollBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }



    /* =====================================================
            4. MENU MOBILE
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("#nav-menu");

    if (menuToggle && navMenu) {


        /* -----------------------------------------------
                OUVERTURE / FERMETURE
        ------------------------------------------------ */

        menuToggle.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        });


        /* -----------------------------------------------
                FERMER APRÈS CLIC SUR UN LIEN
        ------------------------------------------------ */

        const menuLinks = navMenu.querySelectorAll("a");

        menuLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove("menu-open");

            });

        });


        /* -----------------------------------------------
                CLIQUER À L'EXTÉRIEUR
        ------------------------------------------------ */

        document.addEventListener("click", (event) => {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove("menu-open");

            }

        });


        /* -----------------------------------------------
                TOUCHE ESC
        ------------------------------------------------ */

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove("menu-open");

            }

        });

    }



    /* =====================================================
            5. ANIMATIONS AU SCROLL
    ===================================================== */

    const reveals = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
    );


    if (reveals.length > 0) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -50px 0px"
            }
        );


        reveals.forEach(element => {

            revealObserver.observe(element);

        });

    }



    /* =====================================================
            6. COMPTEURS
    ===================================================== */

    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {

        let counterStarted = false;


        function animateCounters() {

            counters.forEach(counter => {

                const target = parseInt(
                    counter.dataset.target,
                    10
                );


                if (isNaN(target)) {
                    return;
                }


                let current = 0;

                const duration = 1600;

                const startTime = performance.now();


                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );


                    const easedProgress =
                        1 - Math.pow(1 - progress, 3);


                    current = Math.floor(
                        easedProgress * target
                    );


                    counter.textContent = current;


                    if (progress < 1) {

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.textContent =
                            target + "+";

                    }

                }


                requestAnimationFrame(
                    updateCounter
                );

            });

        }


        const statsSection =
            document.getElementById("stats");


        if (statsSection) {

            const counterObserver =
                new IntersectionObserver(
                    (entries, observer) => {

                        entries.forEach(entry => {

                            if (
                                entry.isIntersecting &&
                                !counterStarted
                            ) {

                                animateCounters();

                                counterStarted = true;

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        });

                    },
                    {
                        threshold: 0.3
                    }
                );


            counterObserver.observe(
                statsSection
            );

        }

    }



    /* =====================================================
            7. BARRES DE COMPÉTENCES
    ===================================================== */

    const progressBars =
        document.querySelectorAll(".progress-bar");


    if (progressBars.length > 0) {

        progressBars.forEach(bar => {

            bar.style.animationPlayState = "paused";

        });


        const progressObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.style.animationPlayState =
                                "running";

                            entry.target.classList.add(
                                "show"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.3
                }
            );


        progressBars.forEach(bar => {

            progressObserver.observe(bar);

        });

    }



    /* =====================================================
            8. FORMULAIRE EMAILJS
    ===================================================== */

    const contactForm =
        document.getElementById("contactForm");


    if (
        contactForm &&
        typeof emailjs !== "undefined"
    ) {

        emailjs.init({
            publicKey: "eQMZElVi0HZYXKon8"
        });


        contactForm.addEventListener(
            "submit",
            async function(event) {

                event.preventDefault();


                const button =
                    this.querySelector("button");


                if (!button) {
                    return;
                }


                const oldText =
                    button.innerHTML;


                button.disabled = true;

                button.innerHTML =
                    "Envoi en cours...";


                try {

                    await emailjs.sendForm(
                        "service_t55design",
                        "template_pj4kt5y",
                        this
                    );


                    alert(
                        "✅ Votre message a été envoyé avec succès."
                    );


                    this.reset();


                } catch (error) {

                    console.error(
                        "Erreur EmailJS :",
                        error
                    );


                    alert(
                        "❌ L'envoi a échoué. Veuillez réessayer."
                    );


                } finally {

                    button.disabled = false;

                    button.innerHTML =
                        oldText;

                }

            }
        );

    }



    /* =====================================================
            9. DARK / LIGHT MODE
    ===================================================== */

    const themeToggle =
        document.getElementById("themeToggle");

    const body =
        document.body;


    function applyTheme(theme) {

        if (theme === "light") {

            body.classList.add("light");

        } else {

            body.classList.remove("light");

        }


        updateThemeIcon();

    }


    function updateThemeIcon() {

        if (!themeToggle) {
            return;
        }


        if (body.classList.contains("light")) {

            themeToggle.innerHTML =
                '<i class="fas fa-sun"></i>';

            themeToggle.setAttribute(
                "aria-label",
                "Activer le mode sombre"
            );

        } else {

            themeToggle.innerHTML =
                '<i class="fas fa-moon"></i>';

            themeToggle.setAttribute(
                "aria-label",
                "Activer le mode clair"
            );

        }

    }


    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme) {

        applyTheme(savedTheme);

    } else {

        applyTheme("dark");

    }


    if (themeToggle) {

        themeToggle.addEventListener(
            "click",
            () => {

                const newTheme =
                    body.classList.contains("light")
                        ? "dark"
                        : "light";


                localStorage.setItem(
                    "theme",
                    newTheme
                );


                applyTheme(newTheme);

            }
        );

    }



    /* =====================================================
            10. PHOTO HERO AUTOMATIQUE
    ===================================================== */

    const heroPhoto =
        document.getElementById("heroPhoto");


    if (heroPhoto) {

        const photos = [

            "images/T55_Design.png",

            "images/2026_07_09_07_42_IMG_5287.PNG"

        ];


        let photoIndex = 0;


        function changeHeroPhoto() {

            photoIndex++;

            if (
                photoIndex >= photos.length
            ) {

                photoIndex = 0;

            }


            heroPhoto.style.opacity = "0";


            setTimeout(() => {

                heroPhoto.src =
                    photos[photoIndex];


                heroPhoto.onload = () => {

                    heroPhoto.style.opacity =
                        "1";

                };

            }, 400);

        }


        setInterval(
            changeHeroPhoto,
            4000
        );

    }



    /* =====================================================
            11. LANGUE FR / EN
    ===================================================== */

    const langToggle =
        document.getElementById("lang-toggle");


    let currentLang =
        localStorage.getItem("language") || "fr";


    function updateLanguageButton() {

        if (!langToggle) {
            return;
        }


        langToggle.textContent =
            currentLang === "fr"
                ? "🇫🇷 FR"
                : "🇬🇧 EN";

    }


    function animateTitle(lang) {

        const title =
            document.getElementById("job-title");


        if (!title) {
            return;
        }


        const text =
            title.dataset[lang];


        if (!text) {
            return;
        }


        const words =
            text
                .split("•")
                .map(word => word.trim())
                .filter(Boolean);


        title.innerHTML = "";


        words.forEach((word, index) => {

            const span =
                document.createElement("span");


            span.textContent = word;

            span.style.display =
                "inline-block";


            span.style.animation =
                `wordAppear 1.2s cubic-bezier(.22,1,.36,1) forwards ${index * 0.4}s`;


            title.appendChild(span);


            if (
                index <
                words.length - 1
            ) {

                title.appendChild(
                    document.createTextNode(" • ")
                );

            }

        });

    }


    function changeLanguage(lang) {

        currentLang = lang;


        document.body.classList.toggle(
            "english",
            lang === "en"
        );


        const translatedElements =
            document.querySelectorAll(
                "[data-fr]"
            );


        translatedElements.forEach(
            element => {

                if (
                    element.id === "job-title"
                ) {

                    return;

                }


                const translation =
                    element.dataset[lang];


                if (
                    translation === undefined
                ) {

                    return;

                }


                const textNode =
                    Array.from(
                        element.childNodes
                    ).find(
                        node =>
                            node.nodeType ===
                            Node.TEXT_NODE &&
                            node.textContent.trim()
                    );


                if (textNode) {

                    textNode.textContent =
                        translation;

                } else {

                    element.textContent =
                        translation;

                }

            }
        );


        animateTitle(lang);

        updateLanguageButton();


        localStorage.setItem(
            "language",
            lang
        );

    }


    updateLanguageButton();

    changeLanguage(currentLang);


    if (langToggle) {

        langToggle.addEventListener(
            "click",
            () => {

                changeLanguage(
                    currentLang === "fr"
                        ? "en"
                        : "fr"
                );

            }
        );

    }



    /* =====================================================
            12. GALERIE PORTFOLIO
    ===================================================== */

    let galleryImages = [];

    let currentIndex = 0;


    const imageModal =
        document.getElementById(
            "imageModal"
        );


    const modalImage =
        document.getElementById(
            "modalImage"
        );


    const nextBtn =
        document.getElementById(
            "nextBtn"
        );


    const prevBtn =
        document.getElementById(
            "prevBtn"
        );


    function showGalleryImage() {

        if (
            !modalImage ||
            galleryImages.length === 0
        ) {

            return;

        }


        modalImage.src =
            galleryImages[currentIndex];

    }


    function openGallery(images) {

        if (
            !Array.isArray(images) ||
            images.length === 0
        ) {

            return;

        }


        galleryImages =
            images;


        currentIndex = 0;


        showGalleryImage();


        if (imageModal) {

            imageModal.style.display =
                "flex";

            document.body.classList.add(
                "modal-open"
            );

        }

    }


    function nextImage() {

        if (
            galleryImages.length === 0
        ) {

            return;

        }


        currentIndex++;


        if (
            currentIndex >=
            galleryImages.length
        ) {

            currentIndex = 0;

        }


        showGalleryImage();

    }


    function prevImage() {

        if (
            galleryImages.length === 0
        ) {

            return;

        }


        currentIndex--;


        if (currentIndex < 0) {

            currentIndex =
                galleryImages.length - 1;

        }


        showGalleryImage();

    }


    function closeImage() {

        if (!imageModal) {
            return;
        }


        imageModal.style.display =
            "none";


        document.body.classList.remove(
            "modal-open"
        );

    }


    /* -----------------------------------------------------
            GALERIE FR
    ----------------------------------------------------- */

    const galleryFR = [

        "images/CHARTE GRAPHIQUE T55 PRO.PNG",

        "images/charte-iluminar.jpeg",

        "images/CHARTE3.png",

        "images/CHARTE4.png"

    ];


    /* -----------------------------------------------------
            GALERIE EN
    ----------------------------------------------------- */

    const galleryEN = [

        "images/T55 BRAND GUIDELINES.PNG",

        "images/ILUMINAR BRAND GUIDELINE.JPEG",

        "images/BRAND3.png",

        "images/BRAND4.png"

    ];


    function changeGallery() {

        if (
            currentLang === "en"
        ) {

            openGallery(
                galleryEN
            );

        } else {

            openGallery(
                galleryFR
            );

        }

    }


    /* -----------------------------------------------------
            BOUTONS GALERIE
    ----------------------------------------------------- */

    if (nextBtn) {

        nextBtn.addEventListener(
            "click",
            nextImage
        );

    }


    if (prevBtn) {

        prevBtn.addEventListener(
            "click",
            prevImage
        );

    }


    /* -----------------------------------------------------
            FERMETURE MODAL
    ----------------------------------------------------- */

    if (imageModal) {

        imageModal.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    imageModal
                ) {

                    closeImage();

                }

            }
        );

    }


    /* -----------------------------------------------------
            TOUCHE ESC + FLÈCHES
    ----------------------------------------------------- */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !imageModal ||
                imageModal.style.display !== "flex"
            ) {

                return;

            }


            if (
                event.key === "Escape"
            ) {

                closeImage();

            }


            if (
                event.key === "ArrowRight"
            ) {

                nextImage();

            }


            if (
                event.key === "ArrowLeft"
            ) {

                prevImage();

            }

        }
    );


    /* -----------------------------------------------------
            EXPOSER LA FONCTION
            POUR TES BOUTONS HTML
    ----------------------------------------------------- */

    window.changeGallery =
        changeGallery;

    window.openGallery =
        openGallery;

    window.nextImage =
        nextImage;

    window.prevImage =
        prevImage;

    window.closeImage =
        closeImage;



    /* =====================================================
            13. FERMETURE MENU APRÈS CHANGEMENT
            DE TAILLE D'ÉCRAN
    ===================================================== */

    window.addEventListener(
        "resize",
        () => {

            if (
                window.innerWidth > 900 &&
                navMenu &&
                menuToggle
            ) {

                navMenu.classList.remove(
                    "active"
                );

                menuToggle.classList.remove(
                    "active"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }

        }
    );



    /* =====================================================
            14. OPTIMISATION MOBILE
    ===================================================== */

    const isMobile =
        window.matchMedia(
            "(max-width: 768px)"
        ).matches;


    if (isMobile) {

        document.body.classList.add(
            "is-mobile"
        );

    }



    /* =====================================================
            15. FIN
    ===================================================== */

    console.log(
        "✅ Toutes les fonctions @T55 Design sont initialisées."
    );

});

const CACHE_NAME = "t55-design-v1";

const files = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js"
];


self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => cache.addAll(files))
    );

});


self.addEventListener("fetch", event => {

    event.respondWith(
        caches.match(event.request)
        .then(response => response || fetch(event.request))
    );

});

const CACHE_NAME = "t55-design-v1";

const filesToCache = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/T55_Design.png"
];


self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(filesToCache);
        })
    );

});


self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys.map(key => {

                    if(key !== CACHE_NAME){
                        return caches.delete(key);
                    }

                })
            );

        })
    );

});


self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
        .then(response => {

            return response || fetch(event.request);

        })

    );

});
if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
        .register("./service-worker.js")
        .then(() => {

            console.log("✅ Application T55 Design installable");

        })
        .catch(error => {

            console.log("Erreur Service Worker :", error);

        });

    });

}