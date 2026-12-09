
document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".gallery-track");
    const viewport = document.querySelector(".gallery-window");
    const cards = Array.from(
        document.querySelectorAll(".gallery-card")
    );

    const prev = document.querySelector(".gallery-prev");
    const next = document.querySelector(".gallery-next");
    const dotsBox = document.querySelector(".gallery-dots");

    if (!track || !viewport || !cards.length || !prev || !next || !dotsBox) {
        return;
    }

    let currentIndex = 0;
    let visibleCards = 4;
    let startX = 0;

    function getVisibleCards() {
        if (window.innerWidth <= 850) return 2;
        if (window.innerWidth <= 1100) return 3;
        return 4;
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - visibleCards);
    }

    function createDots() {
        dotsBox.innerHTML = "";

        for (let i = 0; i <= getMaxIndex(); i++) {

            const dot = document.createElement("button");

            dot.className = "gallery-dot";
            dot.setAttribute("aria-label", "Go to slide " + (i + 1));

            dot.addEventListener("click", function () {
                currentIndex = i;
                updateSlider();
            });

            dotsBox.appendChild(dot);
        }
    }

    function updateSlider() {

        visibleCards = getVisibleCards();

        currentIndex = Math.max(
            0,
            Math.min(currentIndex, getMaxIndex())
        );

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            window.getComputedStyle(track).gap
        ) || 0;

        const movement = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${movement}px)`;

        prev.disabled = currentIndex === 0;
        next.disabled = currentIndex === getMaxIndex();

        Array.from(dotsBox.children).forEach((dot, i) => {
            dot.classList.toggle(
                "active",
                i === currentIndex
            );
        });
    }

    prev.addEventListener("click", function () {
        currentIndex--;
        updateSlider();
    });

    next.addEventListener("click", function () {
        currentIndex++;
        updateSlider();
    });

    /* MOBILE TOUCH SWIPE */

    viewport.addEventListener("touchstart", function (event) {
        startX = event.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener("touchend", function (event) {

        const endX = event.changedTouches[0].clientX;
        const difference = startX - endX;

        if (Math.abs(difference) > 40) {

            if (difference > 0) {
                currentIndex++;
            } else {
                currentIndex--;
            }

            updateSlider();
        }

    }, { passive: true });

    /* RESIZE */

    window.addEventListener("resize", function () {

        const newVisible = getVisibleCards();

        if (newVisible !== visibleCards) {
            visibleCards = newVisible;
            currentIndex = 0;
            createDots();
        }

        updateSlider();
    });

    visibleCards = getVisibleCards();

    createDots();
    updateSlider();

});

















// ==========================================
// CLIENT TRANSFORMATION IMAGE LIGHTBOX
// ==========================================

const transformationCards = document.querySelectorAll(".gallery-card img");

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

// Open selected image
transformationCards.forEach((image) => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        imageLightbox.classList.add("active");
        imageLightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    });

});

// Close function
function closeLightbox() {

    imageLightbox.classList.remove("active");
    imageLightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}

// Close button
lightboxClose.addEventListener("click", closeLightbox);

// Close when clicking outside image
imageLightbox.addEventListener("click", (event) => {

    if (event.target === imageLightbox) {
        closeLightbox();
    }

});

// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && imageLightbox.classList.contains("active")) {
        closeLightbox();
    }

});

