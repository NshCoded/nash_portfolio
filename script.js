
const revealElements = document.querySelectorAll(
    ".about, .projects, .contact, .project-card, .visual-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});



const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Ian. Designed & Built with passion.`;
}


const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// ==============================
// IMAGE LIGHTBOX
// ==============================

const galleries = document.querySelectorAll(
    ".gallery-grid, .certificates-grid"
);

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");

if (lightbox && lightboxImage && lightboxClose) {

    galleries.forEach((gallery) => {

        gallery.addEventListener("click", (event) => {

            const clickedCard = event.target.closest(
                ".gallery-item, .certificate-card"
            );

            if (!clickedCard) return;

            const clickedImage = clickedCard.querySelector("img");

            if (!clickedImage) return;

            lightboxImage.src = clickedImage.src;
            lightboxImage.alt = clickedImage.alt;

            lightbox.classList.add("active");
        });

    });

    // Close button
    lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    // Click outside image
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });

    // Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }
    });

const revealElements = document.querySelectorAll(
    ".section-label, h2, .project-card, .gallery-item, .certificate-card, .design-category, .about-content, .contact-content"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
}
// FLOATING BACK TO TOP BUTTON
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopButton.classList.add("visible");
        } else {
            backToTopButton.classList.remove("visible");
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}