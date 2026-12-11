import { initCursor } from "./cursor.js";
import { initIntro } from "./intro.js";
import { initTransitions } from "./transition.js";
import { initScroll } from "./scroll.js";
import { initMotion } from "./motion.js";
import { initAboutSlider } from "./about-slider.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // 1. Initialize Cinematic Intro first
  await initIntro();

  // 2. Initialize smooth scroll (Lenis)
  initScroll();

  // 3. Initialize custom cursor
  initCursor();

  // 4. Initialize GSAP animations & scroll triggers
  initMotion();

  // 5. Initialize V transitions for navigation
  initTransitions();

  // 6. Initialize About Slider
  initAboutSlider();
});

document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".nav-glass-panel");

  if (!nav) return;

  function handleScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 450);
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();
});

document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const servicesDropdown = document.querySelector(".nav-dropdown");
  const servicesLink = servicesDropdown?.querySelector(":scope > .nav-link");

  if (!menuButton || !navLinks) return;

  function closeMenu() {
    navLinks.classList.remove("show");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    servicesDropdown?.classList.remove("dropdown-open");
    servicesLink?.setAttribute("aria-expanded", "false");
  }

  menuButton.setAttribute("aria-expanded", "false");

  menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("show");

    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Expand/collapse Services submenu on mobile
  if (servicesLink && servicesDropdown) {
    servicesLink.addEventListener("click", function (event) {
      if (window.innerWidth <= 991.98) {
        event.preventDefault();

        const isOpen = servicesDropdown.classList.toggle("dropdown-open");

        servicesLink.setAttribute("aria-expanded", String(isOpen));
      }
    });
  }

  // Close after selecting a navigation link
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        window.innerWidth <= 991.98 &&
        !link.closest(".nav-dropdown > .nav-link")
      ) {
        closeMenu();
      }
    });
  });

  // Close when clicking outside the navbar
  document.addEventListener("click", function (event) {
    if (window.innerWidth <= 991.98 && !event.target.closest("#navbar")) {
      closeMenu();
    }
  });

  // Reset mobile state when returning to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 991.98) {
      closeMenu();
    }
  });
});



/* ABOUT PAGE - THREE CARDS SHOW / HIDE */

document.addEventListener("DOMContentLoaded", function () {

    const readMoreBtn = document.getElementById("aboutReadMore");
    const cardsSection = document.getElementById("about-details");
    const aboutSection = document.getElementById("about");

    if (!readMoreBtn || !cardsSection || !aboutSection) {
        return;
    }

    readMoreBtn.addEventListener("click", function () {

        const isExpanded =
            readMoreBtn.getAttribute("aria-expanded") === "true";

        if (!isExpanded) {

            // SHOW ALL THREE CARDS
            cardsSection.hidden = false;

            readMoreBtn.setAttribute("aria-expanded", "true");

            readMoreBtn.innerHTML =
                'Read Less <i class="fa fa-arrow-up"></i>';

            cardsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } else {

            // HIDE ALL THREE CARDS
            cardsSection.hidden = true;

            readMoreBtn.setAttribute("aria-expanded", "false");

            readMoreBtn.innerHTML =
                'Read More <i class="fa fa-arrow-down"></i>';

            aboutSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});



document.querySelectorAll('.vewd-faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.vewd-faq-item');
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.vewd-faq-item').forEach(faq => {
      faq.classList.remove('active');
    });

    if (!isActive) {
      item.classList.add('active');
    }
  });
});



// SERVICES SLIDER ARROW NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".services-slider-track");
    const prevBtn = document.querySelector(".service-prev");
    const nextBtn = document.querySelector(".service-next");

    if (!track || !prevBtn || !nextBtn) return;

    function getScrollAmount() {
        const card = track.querySelector(".service-slide");
        if (!card) return 300;

        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    nextBtn.addEventListener("click", function () {
        track.scrollBy({
            left: getScrollAmount(),
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", function () {
        track.scrollBy({
            left: -getScrollAmount(),
            behavior: "smooth"
        });
    });

});




