
/* ==========================================
   GYMCOACH ABOUT HERO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const aboutSection = document.querySelector(".about-hero");

    if (!aboutSection) return;

    // Check user's motion preference
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Show content immediately if reduced motion is enabled
    if (reduceMotion || !("IntersectionObserver" in window)) {

        aboutSection.classList.add("about-visible");
        return;

    }

    // Scroll reveal animation
    const aboutObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    aboutSection.classList.add("about-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    aboutObserver.observe(aboutSection);

});





























/* ==========================================
   AUTOMATIC IMAGE COLLAGE HEIGHT
   GYMCOACH GALLERY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.querySelector(".fitness-collage");

    if (!gallery) return;

    function updateGallery() {

        const styles = getComputedStyle(gallery);

        const rowHeight =
            parseFloat(styles.getPropertyValue("--gallery-row")) || 6;

        const gap =
            parseFloat(styles.getPropertyValue("--gallery-gap")) || 12;

        const cards = gallery.querySelectorAll(
            ".fitness-collage__item"
        );

        cards.forEach(card => {

            const image = card.querySelector("img");

            if (!image || !image.naturalWidth || !image.naturalHeight) {
                return;
            }

            const cardWidth = card.getBoundingClientRect().width;

            if (!cardWidth) return;

            // Read original image ratio
            const imageRatio = image.naturalHeight / image.naturalWidth;

            // Calculate natural image height
            const imageHeight = cardWidth * imageRatio;

            // Calculate required grid rows
            const rowSpan = Math.ceil(
                (imageHeight + gap) / (rowHeight + gap)
            );

            // Apply calculated height automatically
            card.style.gridRowEnd = `span ${rowSpan}`;

        });

    }

    // Listen for image loading
    gallery.querySelectorAll("img").forEach(image => {

        image.addEventListener("load", updateGallery);

        image.addEventListener("error", function () {
            console.warn("Image could not load:", image.src);
        });

    });

    // Recalculate when gallery width changes
    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(() => {
            updateGallery();
        });

        resizeObserver.observe(gallery);

    } else {

        window.addEventListener("resize", updateGallery);

    }

    // Detect newly added image cards
    const mutationObserver = new MutationObserver(() => {

        gallery.querySelectorAll("img").forEach(image => {

            if (!image.dataset.galleryReady) {

                image.dataset.galleryReady = "true";

                image.addEventListener("load", updateGallery);

            }

        });

        updateGallery();

    });

    mutationObserver.observe(gallery, {
        childList: true,
        subtree: true
    });

    // Initial calculation
    updateGallery();

});






























/* ==========================================
   AUTOMATIC IMAGE HEIGHT CALCULATION
   GYMCOACH TRANSFORMATION GALLERY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.querySelector(".transformation-grid");

    if (!gallery) return;

    const getGridSettings = () => {

        const styles = getComputedStyle(gallery);

        return {
            row: parseFloat(styles.getPropertyValue("--tg-row")) || 8,
            gap: parseFloat(styles.getPropertyValue("--tg-gap")) || 12
        };

    };

    function updateGallery() {

        const { row, gap } = getGridSettings();

        const cards = gallery.querySelectorAll(
            ".transformation-item"
        );

        cards.forEach(card => {

            const image = card.querySelector("img");

            if (!image || !image.naturalWidth || !image.naturalHeight) {
                return;
            }

            const cardWidth = card.getBoundingClientRect().width;

            if (!cardWidth) return;

            // Read original image dimensions
            const aspectRatio =
                image.naturalHeight / image.naturalWidth;

            // Calculate natural image height at current card width
            const calculatedHeight = cardWidth * aspectRatio;

            // Calculate the grid row span
            const rows = Math.ceil(
                (calculatedHeight + gap) / (row + gap)
            );

            // Apply automatic height
            card.style.gridRowEnd = `span ${rows}`;

        });

    }

    // Handle image loading
    gallery.querySelectorAll("img").forEach(image => {

        if (image.complete && image.naturalWidth > 0) {

            updateGallery();

        } else {

            image.addEventListener("load", updateGallery);

            image.addEventListener("error", function () {
                console.warn("Unable to load gallery image:", image.src);
            });

        }

    });

    // Handle gallery resizing
    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(() => {
            updateGallery();
        });

        resizeObserver.observe(gallery);

    } else {

        window.addEventListener("resize", updateGallery);

    }

    // Detect new images added through HTML or JavaScript
    const mutationObserver = new MutationObserver(() => {

        gallery.querySelectorAll("img").forEach(image => {

            if (!image.dataset.galleryListener) {

                image.dataset.galleryListener = "true";

                image.addEventListener("load", updateGallery);

            }

        });

        updateGallery();

    });

    mutationObserver.observe(gallery, {
        childList: true,
        subtree: true
    });

    // Initial layout
    updateGallery();

});

























/* ==========================================
   GYMCOACH AUTOMATIC IMAGE COLLAGE
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.querySelector(".coach-gallery-grid");

    if (!gallery) return;

    function updateGallery() {

        const styles = getComputedStyle(gallery);

        const rowHeight =
            parseFloat(styles.getPropertyValue("--cg-row")) || 6;

        const gap =
            parseFloat(styles.getPropertyValue("--cg-gap")) || 12;

        const cards = gallery.querySelectorAll(
            ".coach-gallery-item"
        );

        cards.forEach(card => {

            const image = card.querySelector("img");

            if (
                !image ||
                !image.naturalWidth ||
                !image.naturalHeight
            ) {
                return;
            }

            const cardWidth = card.getBoundingClientRect().width;

            if (!cardWidth) return;

            // Get original image ratio
            const ratio = image.naturalHeight / image.naturalWidth;

            // Calculate image height at current card width
            const imageHeight = cardWidth * ratio;

            // Calculate required grid rows
            const rowSpan = Math.ceil(
                (imageHeight + gap) / (rowHeight + gap)
            );

            // Apply height automatically
            card.style.gridRowEnd = `span ${rowSpan}`;

        });

    }


    // Register image load events
    gallery.querySelectorAll("img").forEach(image => {

        image.addEventListener("load", updateGallery);

        image.addEventListener("error", function () {
            console.warn("Could not load image:", image.src);
        });

    });


    // Recalculate on gallery resizing
    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(() => {
            updateGallery();
        });

        resizeObserver.observe(gallery);

    } else {

        window.addEventListener("resize", updateGallery);

    }


    // Detect newly added images
    const mutationObserver = new MutationObserver(() => {

        gallery.querySelectorAll("img").forEach(image => {

            if (image.dataset.galleryLoaded) return;

            image.dataset.galleryLoaded = "true";

            image.addEventListener("load", updateGallery);

        });

        updateGallery();

    });

    mutationObserver.observe(gallery, {
        childList: true,
        subtree: true
    });


    // Initial layout
    updateGallery();

});
