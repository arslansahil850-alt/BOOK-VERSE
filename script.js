++ // ==========================================
// BOOKVERSE
// COMPLETE WEBSITE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. PRELOADER
    // ======================================

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";

                setTimeout(() => {
                    preloader.style.display = "none";
                }, 600);
            }
        }, 700);
    });


    // ======================================
    // 2. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");

    function openMenu() {
        menuToggle.classList.add("active");
        navLinks.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");
    }

    function closeMenu() {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        // Close menu after clicking a navigation link

        navItems.forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", (event) => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

        // Close menu with Escape key

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Close menu on desktop resize

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    // ======================================
    // 3. HEADER SCROLL EFFECT
    // ======================================

    const header = document.getElementById("header");

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 80) {

            header.style.boxShadow =
                "0 5px 25px rgba(0,0,0,0.08)";

            header.style.background =
                "rgba(248,245,239,0.98)";

        } else {

            header.style.boxShadow = "none";

            header.style.background =
                "rgba(248,245,239,0.94)";

        }

    }

    window.addEventListener("scroll", handleHeaderScroll);

    handleHeaderScroll();


    // ======================================
    // 4. ACTIVE NAVIGATION LINK
    // ======================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);


    // ======================================
    // 5. SMOOTH SCROLLING
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetID = this.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const targetElement = document.querySelector(targetID);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ======================================
    // 6. SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .intro-image,
        .intro-content,
        .importance-card,
        .category-card,
        .book-card,
        .habits-content,
        .habits-image,
        .stat-box,
        .author-card,
        .quote-card,
        .contact-content,
        .contact-form
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ======================================
    // 7. ANIMATED STATISTICS COUNTERS
    // ======================================

    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = Number(counter.dataset.target);

                if (!Number.isFinite(target)) return;

                const duration = 1800;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const easedProgress =
                        1 - Math.pow(1 - progress, 3);

                    const currentValue = Math.floor(
                        easedProgress * target
                    );

                    counter.textContent =
                        currentValue.toLocaleString();

                    if (progress < 1) {

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.textContent =
                            target.toLocaleString() + "+";

                    }

                }

                requestAnimationFrame(updateCounter);

                observer.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });


    // ======================================
    // 8. INSPIRATIONAL QUOTE GENERATOR
    // ======================================

    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");
    const newQuoteButton = document.getElementById("newQuote");

    const quotes = [

        {
            text: "A room without books is like a body without a soul.",
            author: "Marcus Tullius Cicero"
        },

        {
            text: "Reading is a conversation. All books talk. But a good book listens as well.",
            author: "Mark Haddon"
        },

        {
            text: "There is no friend as loyal as a book.",
            author: "Ernest Hemingway"
        },

        {
            text: "Books are a uniquely portable magic.",
            author: "Stephen King"
        },

        {
            text: "The more that you read, the more things you will know.",
            author: "Dr. Seuss"
        },

        {
            text: "Today a reader, tomorrow a leader.",
            author: "Margaret Fuller"
        },

        {
            text: "A book is a dream that you hold in your hands.",
            author: "Neil Gaiman"
        },

        {
            text: "Reading gives us someplace to go when we have to stay where we are.",
            author: "Mason Cooley"
        },

        {
            text: "Think before you speak. Read before you think.",
            author: "Fran Lebowitz"
        },

        {
            text: "Once you learn to read, you will be forever free.",
            author: "Frederick Douglass"
        }

    ];

    let previousQuoteIndex = -1;

    function generateQuote() {

        if (!quoteText || !quoteAuthor) return;

        let randomIndex;

        do {

            randomIndex = Math.floor(
                Math.random() * quotes.length
            );

        } while (
            quotes.length > 1 &&
            randomIndex === previousQuoteIndex
        );

        previousQuoteIndex = randomIndex;

        const selectedQuote = quotes[randomIndex];

        quoteText.style.opacity = "0";

        quoteAuthor.style.opacity = "0";

        setTimeout(() => {

            quoteText.textContent = selectedQuote.text;

            quoteAuthor.textContent = selectedQuote.author;

            quoteText.style.opacity = "1";

            quoteAuthor.style.opacity = "1";

        }, 250);

    }

    if (newQuoteButton) {

        newQuoteButton.addEventListener("click", generateQuote);

    }

    if (quoteText && quoteAuthor) {

        generateQuote();

        quoteText.style.transition = "opacity 0.3s ease";
        quoteAuthor.style.transition = "opacity 0.3s ease";

    }


    // ======================================
    // 9. CONTACT FORM VALIDATION
    // ======================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value;

            const message = document.getElementById("message").value.trim();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                showFormMessage(
                    "Please complete all fields.",
                    "error"
                );

                return;

            }

            if (!emailPattern.test(email)) {

                showFormMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }

            showFormMessage(
                "Your message is valid! Email delivery is not connected yet.",
                "success"
            );

            contactForm.reset();

        });

    }


    function showFormMessage(message, type) {

        if (!formStatus) return;

        formStatus.textContent = message;

        formStatus.style.color =
            type === "success" ? "#687052" : "#b33b32";

    }


    // ======================================
    // 10. NEWSLETTER FORM
    // ======================================

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterEmail =
        document.getElementById("newsletterEmail");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = newsletterEmail.value.trim();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }

            alert(
                "Thank you for joining BOOKVERSE! Newsletter delivery is not connected yet."
            );

            newsletterForm.reset();

        });

    }


    // ======================================
    // 11. BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.getElementById("backToTop");

    function handleBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", handleBackToTop);

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ======================================
    // 12. BOOK CARD HOVER EFFECT
    // ======================================

    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition = "all 0.35s ease";

        });

    });


    // ======================================
    // 13. CATEGORY CARD INTERACTIONS
    // ======================================

    const categoryCards =
        document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.cursor = "pointer";

        });

    });


    // ======================================
    // 14. DYNAMIC COPYRIGHT YEAR
    // ======================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // ======================================
    // 15. IMAGE LOADING FALLBACK
    // ======================================

    const images = document.querySelectorAll("img");

    images.forEach(img => {

        img.addEventListener("error", function () {

            this.style.backgroundColor = "#eee8dc";

            this.alt = "Book image unavailable";

        });

    });


    // ======================================
    // 16. CONSOLE MESSAGE
    // ======================================

    console.log(
        "%c BOOKVERSE ",
        "background: #29231e; color: #c4a477; font-size: 20px; padding: 10px;"
    );

    console.log(
        "Welcome to BOOKVERSE - Discover the power of reading."
    );

});