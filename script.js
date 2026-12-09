

/* =========================================
   GYMCOACH - FINAL HEADER JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("siteHeader");

    const navLinks = document.querySelectorAll(
        ".navigation .nav-link"
    );

    const homePage = "index.html";

    const sectionIDs = [
        "gymVisual",
        "training",
        "contact"
    ];

    if (!header) return;


    /* =====================================
       1. GET CURRENT PAGE
    ===================================== */

    function getCurrentPage() {

        return window.location.pathname
            .split("/")
            .filter(Boolean)
            .pop() || homePage;

    }


    /* =====================================
       2. STICKY HEADER EFFECT
    ===================================== */

    function handleHeaderScroll() {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }


    /* =====================================
       3. ACTIVE NAVIGATION
    ===================================== */

    function setActiveLink(activeLink) {

        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        if (activeLink) {
            activeLink.classList.add("active");
        }

    }


    function findPageLink(page) {

        return Array.from(navLinks).find(link => {

            const url = new URL(link.href);

            const linkPage =
                url.pathname.split("/")
                    .filter(Boolean).pop() || homePage;

            return linkPage === page && !url.hash;

        });

    }


    function findSectionLink(sectionID) {

        return Array.from(navLinks).find(link => {

            const url = new URL(link.href);

            const linkPage =
                url.pathname.split("/")
                    .filter(Boolean).pop() || homePage;

            return (
                linkPage === homePage &&
                url.hash === "#" + sectionID
            );

        });

    }


/* =====================================
   4. DETECT ACTIVE SECTION
===================================== */

function updateActiveSection() {

    if (getCurrentPage() !== homePage) return;

    const activationLine = window.innerHeight * 0.75;

    let activeSection = sectionIDs[0];

    sectionIDs.forEach(id => {

        const section = document.getElementById(id);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= activationLine) {
            activeSection = id;
        }

    });

    // Always activate Contact when its section
    // has entered the lower 75% of the viewport.
    const contactSection = document.getElementById("contact");

    if (contactSection) {

        const contactRect = contactSection.getBoundingClientRect();

        if (
            contactRect.top < activationLine &&
            contactRect.bottom > 0
        ) {
            activeSection = "contact";
        }

    }

    // Contact is also active at the page bottom.
    const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (atPageBottom) {
        activeSection = "contact";
    }

    const activeLink = findSectionLink(activeSection);

    if (activeLink) {
        setActiveLink(activeLink);
    }

}


    /* =====================================
       5. SCROLL EVENT
    ===================================== */

    let scrollFrame = false;

    function handleScroll() {

        if (scrollFrame) return;

        scrollFrame = true;

        requestAnimationFrame(() => {

            handleHeaderScroll();
            updateActiveSection();

            scrollFrame = false;

        });

    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );


/* =====================================
   6. NAVIGATION CLICK
===================================== */

navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const linkURL = new URL(this.href);

        const targetPage =
            linkURL.pathname.split("/")
                .filter(Boolean).pop() || homePage;

        const targetHash = linkURL.hash;
        const currentPage = getCurrentPage();

        // Allow normal navigation for About and Success Stories
        if (targetPage !== homePage || !targetHash) {
            return;
        }

        const targetID = targetHash.substring(1);

        // From About / Success Stories to a Home section
        if (currentPage !== homePage) {

            event.preventDefault();

            sessionStorage.setItem(
                "gymcoachTargetSection",
                targetID
            );

            window.location.href = "index.html";
            return;
        }

        // Home page: smooth scroll without reloading
        const targetSection = document.getElementById(targetID);

        if (!targetSection) return;

        event.preventDefault();

        history.pushState(null, "", targetHash);

        setActiveLink(this);

        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


 
/* =====================================
   7. INITIAL PAGE NAVIGATION
===================================== */

function initializeNavigation() {

    const currentPage = getCurrentPage();

    // About / Success Stories pages
    if (currentPage !== homePage) {

        const activePageLink = findPageLink(currentPage);
        setActiveLink(activePageLink);

        return;
    }

    // Check pending section from another page
    const pendingSection = sessionStorage.getItem(
        "gymcoachTargetSection"
    );

    if (pendingSection) {

        sessionStorage.removeItem("gymcoachTargetSection");

        const targetSection = document.getElementById(pendingSection);

        if (targetSection) {

            setActiveLink(findSectionLink(pendingSection));

            window.addEventListener("load", () => {

                requestAnimationFrame(() => {

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                });

            }, { once: true });

            return;
        }
    }

    // Home page with a section hash
    if (window.location.hash) {

        const targetID = window.location.hash.substring(1);
        const targetSection = document.getElementById(targetID);

        if (targetSection) {

            setActiveLink(findSectionLink(targetID));

            window.addEventListener("load", () => {

                requestAnimationFrame(() => {

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                });

            }, { once: true });

        } else {

            setActiveLink(findSectionLink("gymVisual"));

        }

    } else {

        setActiveLink(findSectionLink("gymVisual"));

    }

    requestAnimationFrame(() => {
        updateActiveSection();
    });

}


    /* =====================================
       8. BROWSER BACK / FORWARD
    ===================================== */

    window.addEventListener("popstate", function () {

        if (getCurrentPage() !== homePage) return;

        if (window.location.hash) {

            const target = document.getElementById(
                window.location.hash.substring(1)
            );

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }

        requestAnimationFrame(() => {
            updateActiveSection();
        });

    });


    /* =====================================
       9. HASH CHANGE
    ===================================== */

    window.addEventListener("hashchange", function () {

        updateActiveSection();

    });


    /* =====================================
       10. INITIALIZE
    ===================================== */

    handleHeaderScroll();

    initializeNavigation();

});


























/* =========================================
   GYMCOACH SLIDER
========================================= */

const visualSlides = document.querySelectorAll(".visual-slide");
const exploreButton = document.getElementById("visualExplore");

const visualHeading = document.querySelector(".visual-content h1");
const visualSubtitle = document.querySelector(".visual-subtitle");
const visualDescription = document.getElementById("visualDescription");

const visualCurrent = document.getElementById("visualCurrent");
const visualProgress = document.getElementById("visualProgress");

let currentVisual = 0;
let isChanging = false;


/* SLIDE CONTENT */

const visualContent = [
    {
        line1: "GYM",
        line2: "COACH",
        subtitle: "FITNESS TRAINING CENTER",
        description:
            "Build strength, improve your fitness and become the strongest version of yourself."
    },
    {
        line1: "BUILD",
        line2: "STRENGTH.",
        subtitle: "PUSH YOUR LIMITS",
        description:
            "Train with focus, build confidence and work towards your fitness goals."
    },
    {
        line1: "OWN",
        line2: "YOUR JOURNEY.",
        subtitle: "YOUR FITNESS STARTS HERE",
        description:
            "Make fitness part of your lifestyle with consistent training and expert guidance."
    }
];


/* CHANGE SLIDE */

function changeVisual(index) {

    if (isChanging || !visualSlides.length) return;

    isChanging = true;

    visualSlides[currentVisual].classList.remove("active");

    currentVisual =
        (index + visualSlides.length) % visualSlides.length;

    visualSlides[currentVisual].classList.add("active");

    const content = visualContent[currentVisual];

    visualHeading.innerHTML =
        `${content.line1}<br><span>${content.line2}</span>`;

    visualSubtitle.textContent = content.subtitle;
    visualDescription.textContent = content.description;

    visualCurrent.textContent =
        String(currentVisual + 1).padStart(2, "0");

    visualProgress.style.width =
        ((currentVisual + 1) / visualSlides.length * 100) + "%";

    setTimeout(() => {
        isChanging = false;
    }, 750);
}


/* NEXT SLIDE */

function nextVisual() {
    changeVisual(currentVisual + 1);
}


/* =========================================
   DESKTOP HOVER
========================================= */

exploreButton.addEventListener("mouseenter", () => {

    const isDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (isDesktop) {
        nextVisual();
    }
});


/* =========================================
   MOBILE TAP / KEYBOARD
========================================= */

exploreButton.addEventListener("click", (event) => {

    const isDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!isDesktop || event.detail === 0) {
        nextVisual();
    }
});


/* =========================================
   VIDEO POPUP
========================================= */

const videoButton = document.getElementById("visualVideo");
const videoModal = document.getElementById("visualVideoModal");
const videoPlayer = document.getElementById("visualVideoPlayer");
const videoClose = document.getElementById("visualVideoClose");


/* OPEN VIDEO */

function openVisualVideo() {

    document.body.classList.add("video-popup-open");

    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    videoPlayer.play().catch(() => {
        // User can press play manually.
    });
}


/* CLOSE VIDEO */

function closeVisualVideo() {

    videoPlayer.pause();
    videoPlayer.currentTime = 0;

    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("video-popup-open");

    document.body.style.overflow = "";
}


/* VIDEO THUMBNAIL */

videoButton.addEventListener("click", openVisualVideo);


/* CLOSE BUTTON */

videoClose.addEventListener("click", closeVisualVideo);


/* CLICK OUTSIDE VIDEO */

videoModal.addEventListener("click", (event) => {

    if (event.target === videoModal) {
        closeVisualVideo();
    }
});


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        videoModal.classList.contains("open")
    ) {
        closeVisualVideo();
    }
});
















/* ==========================================
   GYMCOACH HORIZONTAL IMAGE SLIDER
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".coach-slider");

    if (!slider) return;

    const track = slider.querySelector(".coach-slider-track");
    const slides = slider.querySelectorAll(".coach-slide");

    const prevButton = slider.querySelector(".coach-prev");
    const nextButton = slider.querySelector(".coach-next");

    const currentCounter = slider.querySelector(".coach-current");
    const totalCounter = slider.querySelector(".coach-total");

    let currentIndex = 0;
    let autoSlide;

    const totalSlides = slides.length;

    if (!totalSlides) return;

    totalCounter.textContent =
        String(totalSlides).padStart(2, "0");


    // UPDATE SLIDER POSITION

    function updateSlider() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        currentCounter.textContent =
            String(currentIndex + 1).padStart(2, "0");

    }


    // NEXT IMAGE

    function nextSlide() {

        currentIndex = (currentIndex + 1) % totalSlides;

        updateSlider();

    }


    // PREVIOUS IMAGE

    function prevSlide() {

        currentIndex =
            (currentIndex - 1 + totalSlides) % totalSlides;

        updateSlider();

    }


    // AUTOMATIC SLIDING

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(function () {

            nextSlide();

        }, 3000);

    }


    function stopAutoSlide() {

        clearInterval(autoSlide);

    }


    // NEXT BUTTON

    nextButton.addEventListener("click", function () {

        nextSlide();
        startAutoSlide();

    });


    // PREVIOUS BUTTON

    prevButton.addEventListener("click", function () {

        prevSlide();
        startAutoSlide();

    });


    // PAUSE ON HOVER

    slider.addEventListener("mouseenter", stopAutoSlide);

    slider.addEventListener("mouseleave", startAutoSlide);


    // TOUCH SWIPE SUPPORT

    let touchStartX = 0;

    slider.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    slider.addEventListener("touchend", function (event) {

        const touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {

            if (difference > 0) {
                nextSlide();
            } else {
                prevSlide();
            }

            startAutoSlide();

        }

    }, { passive: true });


    // START

    updateSlider();
    startAutoSlide();

});

























document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(".coach-about");

    if (!section) return;

    const stage = section.querySelector(".coach-stage");
    const heading = section.querySelector(".coach-heading");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Show all content when reduced motion is enabled
    if (reduceMotion) {
        stage.classList.add("is-visible");
        heading.classList.add("is-visible");
        return;
    }

    // Trigger animation when section enters viewport
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                stage.classList.add("is-visible");
                heading.classList.add("is-visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    observer.observe(section);

});

























document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector("#training");

    if (!section) return;

    const heading = section.querySelector(".training-heading");
    const cards = section.querySelectorAll(".training-card");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        heading.classList.add("is-visible");

        cards.forEach(card => {
            card.classList.add("is-visible");
        });

        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            if (entry.target === heading) {
                heading.classList.add("is-visible");
            }

            const cardIndex = [...cards].indexOf(entry.target);

            if (cardIndex !== -1) {
                entry.target.style.transitionDelay =
                    `${cardIndex * 100}ms`;

                entry.target.classList.add("is-visible");
            }

            observer.unobserve(entry.target);

        });

    }, {
        threshold: 0.15
    });

    observer.observe(heading);

    cards.forEach(card => {
        observer.observe(card);
    });

});




























document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".success-track");
    const viewport = document.querySelector(".success-viewport");
    const prevBtn = document.querySelector(".success-prev");
    const nextBtn = document.querySelector(".success-next");
    const dotsContainer = document.querySelector(".success-dots");
    const carousel = document.querySelector(".success-carousel");

    if (!track || !viewport || !prevBtn || !nextBtn || !dotsContainer) {
        return;
    }

    const originalCards = Array.from(track.children);

    if (originalCards.length < 2) return;

    let visibleCount = 3;
    let currentIndex = 3;
    let pageIndex = 0;
    let autoplay = null;
    let isAnimating = false;
    let resizeTimer;

    const autoplayDelay = 4000;

    function getVisibleCount() {
        if (window.innerWidth <= 650) return 1;
        if (window.innerWidth <= 1100) return 2;
        return 3;
    }

    function getGap() {
        return parseFloat(getComputedStyle(track).gap) || 0;
    }

    function getCardWidth() {
        return track.querySelector(".success-card")
            .getBoundingClientRect().width;
    }

    function getStep() {
        return (getCardWidth() + getGap()) * visibleCount;
    }

    // BUILD INFINITE CAROUSEL
    function buildCarousel() {

        stopAutoplay();

        visibleCount = getVisibleCount();

        track.innerHTML = "";

        // Clone last cards
        const lastClones = originalCards
            .slice(-visibleCount)
            .map(card => card.cloneNode(true));

        // Clone first cards
        const firstClones = originalCards
            .slice(0, visibleCount)
            .map(card => card.cloneNode(true));

        lastClones.forEach(card => {
            card.classList.add("is-clone");
            track.appendChild(card);
        });

        originalCards.forEach(card => {
            track.appendChild(card.cloneNode(true));
        });

        firstClones.forEach(card => {
            card.classList.add("is-clone");
            track.appendChild(card);
        });

        currentIndex = visibleCount;
        pageIndex = 0;

        createDots();
        setPosition(false);
        startAutoplay();
    }

    // CREATE PAGINATION DOTS
    function createDots() {

        dotsContainer.innerHTML = "";

        const totalPages = Math.ceil(
            originalCards.length / visibleCount
        );

        for (let i = 0; i < totalPages; i++) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "success-dot";

            dot.setAttribute(
                "aria-label",
                `Go to story group ${i + 1}`
            );

            dot.addEventListener("click", function () {

                if (isAnimating) return;

                pageIndex = i;
                currentIndex = visibleCount + (i * visibleCount);

                setPosition(true);
                restartAutoplay();

            });

            dotsContainer.appendChild(dot);
        }

        updateDots();
    }

    // UPDATE ACTIVE DOT
    function updateDots() {

        const dots = dotsContainer.querySelectorAll(".success-dot");

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === pageIndex);
        });
    }

    // SET CAROUSEL POSITION
    function setPosition(animate = true) {

        track.style.transition = animate
            ? "transform 0.55s ease"
            : "none";

        track.style.transform =
            `translateX(-${currentIndex * (getCardWidth() + getGap())}px)`;

        updateDots();
    }

    // NEXT GROUP
    function nextSlide() {

        if (isAnimating) return;

        isAnimating = true;

        currentIndex += visibleCount;
        pageIndex = (pageIndex + 1) %
            Math.ceil(originalCards.length / visibleCount);

        setPosition(true);
    }

    // PREVIOUS GROUP
    function prevSlide() {

        if (isAnimating) return;

        isAnimating = true;

        currentIndex -= visibleCount;

        const totalPages = Math.ceil(
            originalCards.length / visibleCount
        );

        pageIndex = (pageIndex - 1 + totalPages) % totalPages;

        setPosition(true);
    }

    // HANDLE INFINITE LOOP RESET
    track.addEventListener("transitionend", function (event) {

        if (event.propertyName !== "transform") return;

        const totalCards = originalCards.length;

        // Reached cloned first cards
        if (currentIndex >= totalCards + visibleCount) {

            currentIndex = visibleCount;
            setPosition(false);
        }

        // Reached cloned last cards
        else if (currentIndex < visibleCount) {

            currentIndex = totalCards;
            setPosition(false);
        }

        isAnimating = false;

    });

    // AUTOPLAY
    function startAutoplay() {

        stopAutoplay();

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        autoplay = setInterval(nextSlide, autoplayDelay);
    }

    function stopAutoplay() {
        clearInterval(autoplay);
    }

    function restartAutoplay() {
        startAutoplay();
    }

    // BUTTON EVENTS
    nextBtn.addEventListener("click", function () {
        nextSlide();
        restartAutoplay();
    });

    prevBtn.addEventListener("click", function () {
        prevSlide();
        restartAutoplay();
    });

    // PAUSE ON HOVER
    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);

    // REBUILD ON RESPONSIVE RESIZE
    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {
            buildCarousel();
        }, 200);

    });

    // INITIALIZE
    buildCarousel();

});

/* =====================================
   TOUCH + MOUSE DRAG SUPPORT
===================================== */

const viewport = document.querySelector(".success-viewport");

let isDragging = false;
let startX = 0;
let dragDistance = 0;
let currentTranslate = 0;

viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isDragging = true;
    startX = e.clientX;
    dragDistance = 0;

    viewport.setPointerCapture(e.pointerId);

    // Pause autoplay while dragging
    clearInterval(autoPlay);
});

viewport.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    dragDistance = e.clientX - startX;
});

function finishDragging() {
    if (!isDragging) return;

    isDragging = false;

    const threshold = 50;

    if (dragDistance < -threshold) {
        nextSlide();
    } else if (dragDistance > threshold) {
        prevSlide();
    }

    dragDistance = 0;

    // Restart autoplay
    autoPlay = setInterval(nextSlide, 4000);
}

viewport.addEventListener("pointerup", finishDragging);
viewport.addEventListener("pointercancel", finishDragging);





























document.addEventListener("DOMContentLoaded", function () {

    const ctaCard = document.querySelector(".gym-cta-card");

    if (!ctaCard) return;

    // Scroll reveal animation
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observerInstance.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        observer.observe(ctaCard);

    } else {

        ctaCard.classList.add("is-visible");

    }

});


















document.addEventListener("DOMContentLoaded", function () {

    const socialButtons = document.querySelectorAll(
        ".social-float-btn"
    );

    socialButtons.forEach(button => {

        // Accessibility keyboard support
        button.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                button.click();
            }

        });

    });

});




















document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("gymEnquiryForm");
    const status = document.getElementById("formStatus");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const name = document.getElementById("gymName").value.trim();
        const phone = document.getElementById("gymPhone").value.trim();
        const email = document.getElementById("gymEmail").value.trim();
        const message = document.getElementById("gymMessage").value.trim();

        const recipient = "info@gymcoach.in"; // Replace with your actual email
        const subject = encodeURIComponent("New GYMCOACH Website Enquiry");

        const body = encodeURIComponent(
            "New Enquiry from GYMCOACH Website\n\n" +
            "Name: " + name + "\n" +
            "Mobile Number: " + phone + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        const mailtoLink =
            "mailto:" + recipient +
            "?subject=" + subject +
            "&body=" + body;

        status.textContent = "Opening your email application...";

        window.location.href = mailtoLink;

    });

});













/* ==========================================
   GYMCOACH - WHATSAPP ENQUIRY FORM
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.getElementById("gymEnquiryForm");
    const formStatus = document.getElementById("formStatus");

    if (!enquiryForm) return;

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("gymName").value.trim();
        const phone = document.getElementById("gymPhone").value.trim();
        const email = document.getElementById("gymEmail").value.trim();
        const message = document.getElementById("gymMessage").value.trim();

        // WhatsApp receiving number
        const whatsappNumber = "919360662094";

        // Build WhatsApp enquiry
        const whatsappMessage =
`🏋️ NEW GYMCOACH WEBSITE ENQUIRY

👤 Name: ${name}

📱 Mobile Number: ${phone}

📧 Email: ${email}

🎯 Fitness Goals / Enquiry:
${message}

━━━━━━━━━━━━━━━━
Source: GYMCOACH Website`;

        // Create WhatsApp URL
        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Show status
        if (formStatus) {
            formStatus.textContent = "Opening WhatsApp...";
        }

        // Open WhatsApp
        const whatsappWindow = window.open(whatsappURL, "_blank");

        if (!whatsappWindow) {
            window.location.href = whatsappURL;
        }

    });

});
