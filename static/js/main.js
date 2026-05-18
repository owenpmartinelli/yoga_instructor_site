// Mobile navigation
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

// FAQ accordion
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const answer = button.nextElementSibling;
        const icon = button.querySelector(".faq-icon");
        const isOpen = answer.classList.toggle("is-open");

        button.setAttribute("aria-expanded", String(isOpen));
        if (icon) {
            icon.textContent = isOpen ? "−" : "+";
        }
    });
});

// Close mobile menu after selecting a link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (navMenu && navMenu.classList.contains("is-open")) {
            navMenu.classList.remove("is-open");
            navToggle?.setAttribute("aria-expanded", "false");
        }
    });
});


// Scroll fade-in animation
const fadeElements = document.querySelectorAll(".scroll-fade");

if ("IntersectionObserver" in window) {
    const fadeObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -8% 0px"
        }
    );

    fadeElements.forEach((element) => {
        fadeObserver.observe(element);
    });
} else {
    fadeElements.forEach((element) => {
        element.classList.add("is-visible");
    });
}

// Static sample form behavior for GitHub Pages.
// Replace this sample with a real embedded form or a third-party form action before publishing.
const sampleForms = document.querySelectorAll("[data-sample-form]");

sampleForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const successMessage = form.querySelector(".form-success");
        if (successMessage) {
            successMessage.hidden = false;
            successMessage.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        form.reset();
    });
});
