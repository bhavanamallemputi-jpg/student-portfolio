```javascript
// ======================================
// 1. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
    // Prevent the page from refreshing
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate name
    if (name.length < 2) {
        formStatus.textContent =
            "Please enter a name containing at least 2 characters.";
        formStatus.style.color = "#f87171";
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent =
            "Please enter a valid email address.";
        formStatus.style.color = "#f87171";
        return;
    }

    // Validate message
    if (message.length < 10) {
        formStatus.textContent =
            "Please enter a message containing at least 10 characters.";
        formStatus.style.color = "#f87171";
        return;
    }

    // Display success message
    formStatus.textContent =
        "Thank you, " + name + "! Your form passed validation.";

    formStatus.style.color = "#4ade80";

    // Clear the form fields
    contactForm.reset();
});


// ======================================
// 2. SCROLL REVEAL ANIMATIONS
// ======================================

const animatedSections = document.querySelectorAll(
    ".section, .project-card"
);

// Use the animation only when supported and appropriate
if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    animatedSections.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition =
            "opacity 0.7s ease, transform 0.7s ease";
    });

    const observer = new IntersectionObserver(
        function (entries, currentObserver) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    animatedSections.forEach(function (element) {
        observer.observe(element);
    });
} else {
    // Keep everything visible if animations are not supported
    animatedSections.forEach(function (element) {
        element.style.opacity = "1";
        element.style.transform = "none";
    });
}


// ======================================
// 3. ACTIVE NAVIGATION LINK
// ======================================

const navigationLinks = document.querySelectorAll(".nav-links a");

const pageSections = document.querySelectorAll(
    "section[id]"
);

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navigationLinks.forEach(function (link) {
                        const isActive =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                }
            });
        },
        {
            rootMargin: "-25% 0px -60% 0px"
        }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}
```
// Typing animation in the Hero section
const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "Student",
        "Aspiring Developer",
        "Web Developer"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent = currentWord.substring(
            0,
            characterIndex
        );

        let delay = isDeleting ? 60 : 100;

        // Pause when a complete word appears
        if (!isDeleting && characterIndex === currentWord.length) {
            delay = 1200;
            isDeleting = true;
        }

        // Move to the next word
        else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 400;
        }

        setTimeout(typeEffect, delay);
    }

    typeEffect();
}