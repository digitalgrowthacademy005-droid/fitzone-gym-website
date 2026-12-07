
/* =========================================
   GYMCOACH SUCCESS STORIES HERO SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".ss-hero");

    if (!hero) return;

    const mainImage = hero.querySelector(".ss-main-image");
    const title = hero.querySelector("#ss-title");
    const category = hero.querySelector("#ss-category");
    const description = hero.querySelector("#ss-description");

    const viewport = hero.querySelector(".ss-cards-viewport");
    const cards = Array.from(hero.querySelectorAll(".ss-card"));

    const prevButton = hero.querySelector(".ss-prev");
    const nextButton = hero.querySelector(".ss-next");

    const progress = hero.querySelector("#ss-progress");
    const content = hero.querySelector(".ss-content");

    if (!cards.length) return;

    let activeIndex = 0;
    let autoplayInterval = null;
    let isInteracting = false;

    const autoplayDelay = 4500;

    /* =====================================
       CHANGE ACTIVE STORY
    ===================================== */

    function activateStory(index) {

        if (index < 0 || index >= cards.length) return;

        activeIndex = index;

        const selectedCard = cards[index];

        const image = selectedCard.dataset.image;
        const heading = selectedCard.dataset.title;
        const label = selectedCard.dataset.category;
        const text = selectedCard.dataset.description;

        /* Change image */

        mainImage.classList.add("ss-changing");

        const newImage = new Image();

        newImage.onload = function () {

            mainImage.src = image;
            mainImage.classList.remove("ss-changing");

        };

        newImage.onerror = function () {
            mainImage.classList.remove("ss-changing");
        };

        newImage.src = image;

        /* Change text */

        content.classList.remove("ss-content-changing");

        void content.offsetWidth;

        title.innerHTML = heading.replace(
            /\. /g,
            ".<br>"
        );

        category.textContent = label;
        description.textContent = text;

        content.classList.add("ss-content-changing");

        /* Active card */

        cards.forEach(function (card, cardIndex) {

            card.classList.toggle(
                "active",
                cardIndex === index
            );

        });

        /* Progress */

        progress.textContent = String(index + 1).padStart(2, "0");

        /* Move selected card into view */

        const cardLeft = selectedCard.offsetLeft;

        const targetScroll =
            cardLeft -
            (viewport.clientWidth / 2) +
            (selectedCard.offsetWidth / 2);

        viewport.scrollTo({
            left: Math.max(0, targetScroll),
            behavior: "smooth"
        });

    }

    /* =====================================
       NEXT AND PREVIOUS
    ===================================== */

    function nextStory() {

        const nextIndex = (activeIndex + 1) % cards.length;

        activateStory(nextIndex);

    }

    function previousStory() {

        const previousIndex =
            (activeIndex - 1 + cards.length) % cards.length;

        activateStory(previousIndex);

    }

    nextButton.addEventListener("click", function () {

        stopAutoplay();
        nextStory();
        startAutoplay();

    });

    prevButton.addEventListener("click", function () {

        stopAutoplay();
        previousStory();
        startAutoplay();

    });

    /* =====================================
       CLICK IMAGE CARD
    ===================================== */

    cards.forEach(function (card, index) {

        card.addEventListener("click", function () {

            stopAutoplay();

            activateStory(index);

            startAutoplay();

        });

    });

    /* =====================================
       AUTOMATIC ROTATION
    ===================================== */

    function startAutoplay() {

        stopAutoplay();

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        if (document.hidden) return;

        autoplayInterval = setInterval(function () {

            if (!isInteracting) {
                nextStory();
            }

        }, autoplayDelay);

    }

    function stopAutoplay() {

        clearInterval(autoplayInterval);

    }

    /* Pause on hover */

    hero.addEventListener("mouseenter", function () {

        isInteracting = true;

    });

    hero.addEventListener("mouseleave", function () {

        isInteracting = false;

    });

    /* Pause when tab is hidden */

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }

    });

    /* Pause when visitor touches the gallery */

    viewport.addEventListener("touchstart", function () {

        isInteracting = true;

    }, { passive: true });

    viewport.addEventListener("touchend", function () {

        isInteracting = false;

    }, { passive: true });

    /* INITIALISE */

    activateStory(0);
    startAutoplay();

});



















document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("transformationsGrid");
    const nextButton = document.getElementById("transformNext");
    const prevButton = document.getElementById("transformPrev");
    const pageLabel = document.getElementById("transformPage");

    if (!grid || !nextButton || !prevButton || !pageLabel) return;

    const cards = Array.from(
        grid.querySelectorAll(".transformation-card")
    );

    const pageSize = 8;
    const overlap = 4;
    let page = 0;

    const totalPages = Math.ceil(
        (cards.length - pageSize) / overlap
    ) + 1;

  function getStartIndex() {
    return Math.min(
        page * overlap,
        Math.max(0, cards.length - pageSize)
    );
}

    function updateGallery() {

        const start = getStartIndex();
        const end = start + pageSize;

        cards.forEach(function (card, index) {

            const shouldShow =
                index >= start && index < end;

            card.classList.remove("is-visible");

            if (shouldShow) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });

        // Reflow before applying entrance animation
        void grid.offsetWidth;

        cards.forEach(function (card, index) {

            if (index >= start && index < end) {
                card.classList.add("is-visible");
            }

        });

        prevButton.disabled = page === 0;
        nextButton.disabled = page === totalPages - 1;

        pageLabel.textContent =
            String(page + 1).padStart(2, "0") +
            " / " +
            String(totalPages).padStart(2, "0");

        nextButton.textContent =
            page === totalPages - 1
                ? "All Stories Viewed"
                : "View More Transformations ↓";

        prevButton.textContent = "← Previous";

    }

    function navigateToPage(newPage) {

        if (newPage < 0 || newPage >= totalPages) return;

        page = newPage;

        updateGallery();

        // Bring gallery back into view after navigation
        grid.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    nextButton.addEventListener("click", function () {
        navigateToPage(page + 1);
    });

    prevButton.addEventListener("click", function () {
        navigateToPage(page - 1);
    });

    // Initial display: cards 1 to 8
    updateGallery();

});
