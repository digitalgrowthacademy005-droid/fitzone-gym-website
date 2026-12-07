
/* =========================================
   GYMCOACH TESTIMONIAL SCROLLER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const viewport = document.querySelector(
        ".gc-testimonial-viewport"
    );

    const track = document.querySelector(
        ".gc-testimonial-track"
    );

    const prevButton = document.querySelector(".gc-prev");
    const nextButton = document.querySelector(".gc-next");

    const modal = document.querySelector(".gc-video-modal");
    const modalVideo = document.querySelector(".gc-modal-video");
    const closeButton = document.querySelector(".gc-video-close");

    if (
        !viewport || !track ||
        !modal || !modalVideo || !closeButton
    ) return;

    /* =====================================
       CONTINUOUS INFINITE SCROLL
    ===================================== */

    const originalCards = Array.from(track.children);

    if (!originalCards.length) return;

    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
    });

    let isPaused = false;
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    let animationFrame = null;

    const SPEED = 0.55;

    function animateScroll() {

        if (!isPaused && !isDragging && !modal.classList.contains("is-open")) {

            viewport.scrollLeft += SPEED;

            const loopWidth = track.scrollWidth / 2;

            if (viewport.scrollLeft >= loopWidth) {
                viewport.scrollLeft -= loopWidth;
            }
        }

        animationFrame = requestAnimationFrame(animateScroll);
    }

    animateScroll();

    /* Pause on hover */

    viewport.addEventListener("mouseenter", function () {
        isPaused = true;
    });

    viewport.addEventListener("mouseleave", function () {
        isPaused = false;
    });

    /* Pause when keyboard focus enters */

    viewport.addEventListener("focusin", function () {
        isPaused = true;
    });

    viewport.addEventListener("focusout", function () {
        isPaused = false;
    });

    /* =====================================
       MANUAL NAVIGATION
    ===================================== */

    function moveNext() {

        isPaused = true;

        viewport.scrollBy({
            left: viewport.clientWidth * 0.65,
            behavior: "smooth"
        });

        setTimeout(() => {
            isPaused = false;
        }, 900);
    }

    function movePrevious() {

        isPaused = true;

        viewport.scrollBy({
            left: -viewport.clientWidth * 0.65,
            behavior: "smooth"
        });

        setTimeout(() => {
            isPaused = false;
        }, 900);
    }

    nextButton.addEventListener("click", moveNext);
    prevButton.addEventListener("click", movePrevious);

    /* =====================================
       MOUSE DRAG
    ===================================== */

    viewport.addEventListener("pointerdown", function (event) {

        if (event.target.closest("button")) return;

        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        isDragging = true;
        isPaused = true;

        startX = event.clientX;
        startScroll = viewport.scrollLeft;

        viewport.classList.add("is-dragging");
        viewport.setPointerCapture(event.pointerId);
    });

    viewport.addEventListener("pointermove", function (event) {

        if (!isDragging) return;

        const distance = event.clientX - startX;

        viewport.scrollLeft = startScroll - distance;
    });

    function stopDragging() {

        if (!isDragging) return;

        isDragging = false;
        viewport.classList.remove("is-dragging");

        const loopWidth = track.scrollWidth / 2;

        if (viewport.scrollLeft >= loopWidth) {
            viewport.scrollLeft -= loopWidth;
        }

        isPaused = false;
    }

    viewport.addEventListener("pointerup", stopDragging);
    viewport.addEventListener("pointercancel", stopDragging);
    viewport.addEventListener("lostpointercapture", stopDragging);

    /* =====================================
       VIDEO POPUP
    ===================================== */

    function openVideo(videoPath) {

        if (!videoPath) return;

        isPaused = true;

        modalVideo.src = videoPath;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        modalVideo.load();

        const playPromise = modalVideo.play();

        if (playPromise !== undefined) {
            playPromise.catch(function () {
                // Visitor can start playback using video controls.
            });
        }
    }

    function closeVideo() {

        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.load();

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        isPaused = false;
    }

    /* Both play buttons and watch story buttons */

    track.addEventListener("click", function (event) {

        const button = event.target.closest(
            ".gc-video-btn, .gc-watch-btn"
        );

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        openVideo(button.dataset.video);
    });

    closeButton.addEventListener("click", closeVideo);

    /* Click outside the video */

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeVideo();
        }
    });

    /* Escape key */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            modal.classList.contains("is-open")
        ) {
            closeVideo();
        }
    });

    /* =====================================
       VISIBILITY CONTROL
    ===================================== */

    document.addEventListener("visibilitychange", function () {
        isPaused = document.hidden;
    });

    /* Stop animation when page is unloaded */

    window.addEventListener("pagehide", function () {
        cancelAnimationFrame(animationFrame);
    });

});
