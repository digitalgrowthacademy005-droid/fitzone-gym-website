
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
