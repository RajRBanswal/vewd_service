
export function initMotion() {

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Ambient Background Motion
    gsap.to('#ambient-background', {
        opacity: 1,
        duration: 2,
        ease: 'power2.inOut',
        delay: 1
    });

    gsap.to('#ambient-background', {
        backgroundPosition: '100% 100%',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Typography Reveal System
    const headings = document.querySelectorAll(
        '.hero-headline, .section-heading'
    );

    headings.forEach(heading => {
        const split = new SplitType(heading, {
            types: 'lines, words'
        });

        gsap.from(split.words, {
            scrollTrigger: {
                trigger: heading,
                start: 'top 85%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power3.out'
        });
    });

    // Image Reveal System
    const imageMasks = document.querySelectorAll('.image-reveal-mask');

    imageMasks.forEach(mask => {
        gsap.from(mask, {
            scrollTrigger: {
                trigger: mask,
                start: 'top 85%'
            },
            clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
            duration: 1.2,
            ease: 'power3.inOut'
        });
    });


    // ==========================================
    // SERVICES HORIZONTAL SLIDER + ARROW NAVIGATION
    // ==========================================

    const servicesPin = document.getElementById('services-pin');
    const servicesTrack = document.querySelector('.services-slider-track');

    if (servicesPin && servicesTrack) {

        const serviceSlides = servicesTrack.querySelectorAll('.service-slide');

        const prevBtn = servicesPin.querySelector('.service-prev');
        const nextBtn = servicesPin.querySelector('.service-next');

        const getScrollDistance = () => {
            return Math.max(
                0,
                servicesTrack.scrollWidth - window.innerWidth
            );
        };

        // GSAP Horizontal Slider
        const servicesTween = gsap.to(servicesTrack, {
            x: () => -getScrollDistance(),
            ease: 'none',

            scrollTrigger: {
                id: 'servicesHorizontal',
                trigger: servicesPin,
                start: 'top top',
                end: () => `+=${getScrollDistance()}`,
                scrub: 1.2,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });

        let currentSlide = 0;

        // Navigate to a particular card
        function goToSlide(index) {

            const trigger = servicesTween.scrollTrigger;

            if (!trigger || !window.lenis) return;

            const maxDistance = getScrollDistance();

            if (maxDistance <= 0) return;

            currentSlide = Math.max(
                0,
                Math.min(index, serviceSlides.length - 1)
            );

            const targetOffset = Math.min(
                serviceSlides[currentSlide].offsetLeft,
                maxDistance
            );

            const progress = targetOffset / maxDistance;

            const targetScroll =
                trigger.start +
                progress * (trigger.end - trigger.start);

            window.lenis.scrollTo(targetScroll, {
                duration: 1.2
            });
        }

        // Previous Card
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
            });
        }

        // Next Card
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
            });
        }

        // Detect current card during manual scrolling
        ScrollTrigger.create({
            trigger: servicesPin,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            onUpdate: self => {

                const currentOffset =
                    self.progress * getScrollDistance();

                let nearestSlide = 0;
                let nearestDistance = Infinity;

                serviceSlides.forEach((slide, index) => {

                    const distance = Math.abs(
                        slide.offsetLeft - currentOffset
                    );

                    if (distance < nearestDistance) {
                        nearestDistance = distance;
                        nearestSlide = index;
                    }

                });

                currentSlide = nearestSlide;
            }
        });

    }


    // ==========================================
    // CINEMATIC PORTFOLIO SEQUENCE
    // ==========================================

    const portfolioPin = document.getElementById('portfolio-cinematic');
    const ribbonPhase = document.getElementById('ribbon-phase');
    const assemblyPhase = document.getElementById('assembly-phase');
    const ribbonThumbs = document.querySelectorAll('.ribbon-thumbnail');
    const gridLayout = document.querySelector('.portfolio-grid-layout');
    const projectCards = document.querySelectorAll('.portfolio-project-card');

    if (portfolioPin && ribbonThumbs.length > 0) {

        // Initial Ribbon Setup
        ribbonThumbs.forEach((thumb, i) => {

            gsap.set(thumb, {
                x: -500 - (i * 200),
                y: window.innerHeight + 200 + (i * 200),
                z: -500 + (i * 100),
                rotationZ: -15,
                rotationY: 20,
                opacity: 0
            });

        });

        // Initial Project Cards Setup
        gsap.set(gridLayout, {
            opacity: 0
        });

        projectCards.forEach(card => {

            gsap.set(card, {
                x: (Math.random() - 0.5) * window.innerWidth,
                y: window.innerHeight + (Math.random() * 500),
                z: (Math.random() * -1000) - 500,
                rotationX: (Math.random() - 0.5) * 90,
                rotationY: (Math.random() - 0.5) * 90,
                rotationZ: (Math.random() - 0.5) * 45,
                opacity: 0
            });

        });

        // Master Timeline
        const portTl = gsap.timeline({
            scrollTrigger: {
                trigger: portfolioPin,
                start: 'top top',
                end: '+=400%',
                scrub: 1,
                pin: true,
                anticipatePin: 1
            }
        });

        // Phase 1: Ribbon Motion
        ribbonThumbs.forEach((thumb, i) => {

            portTl.to(thumb, {
                x: window.innerWidth + 500 + (i * 100),
                y: -500 - (i * 100),
                z: 200,
                rotationZ: 15,
                rotationY: -20,
                opacity: 1,
                ease: 'power1.inOut',
                duration: 2
            }, i * 0.1);

        });

        // Fade out Ribbon
        portTl.to(ribbonPhase, {
            opacity: 0,
            duration: 0.5
        }, '-=1');

        // Phase 2: Assembly
        portTl.to(gridLayout, {
            opacity: 1,
            duration: 0.1
        });

        portTl.to(projectCards, {
            x: 0,
            y: 0,
            z: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'back.out(1.2)',
            duration: 1.5
        }, '-=0.5');

        portTl.to({}, {
            duration: 0.5
        });

        // Phase 3: Dual Marquee
        portTl.to(gridLayout, {
            x: '-30vw',
            ease: 'none',
            duration: 2
        });

    }


    // ==========================================
    // INTERACTIVE FORM ANIMATIONS
    // ==========================================

    const inputs = document.querySelectorAll(
        '.premium-form input, .premium-form textarea'
    );

    inputs.forEach(input => {

        input.addEventListener('focus', () => {
            if (input.nextElementSibling) {
                gsap.to(input.nextElementSibling, {
                    color: 'var(--c-accent)',
                    duration: 0.3
                });
            }
        });

        input.addEventListener('blur', () => {

            if (!input.value && input.nextElementSibling) {
                gsap.to(input.nextElementSibling, {
                    color: 'var(--c-text-muted)',
                    duration: 0.3
                });
            }

        });

    });

}


const servicesPin = document.getElementById("services-pin");
const servicesTrack = document.querySelector(".services-slider-track");

if (servicesPin && servicesTrack) {

    const slides = gsap.utils.toArray(
        "#services-pin .service-slide"
    );

    const prevBtn = document.querySelector(".service-prev");
    const nextBtn = document.querySelector(".service-next");

    const getScrollDistance = () =>
        Math.max(0, servicesTrack.scrollWidth - servicesPin.clientWidth);

    const servicesTween = gsap.to(servicesTrack, {
        x: () => -getScrollDistance(),
        ease: "none",

        scrollTrigger: {
            trigger: servicesTrack,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            scrub: 1.2,
            pin: servicesPin,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    function moveServiceCard(direction) {

        const trigger = servicesTween.scrollTrigger;
        const maxDistance = getScrollDistance();

        const currentPosition = trigger.progress * maxDistance;

        let currentIndex = 0;
        let minDistance = Infinity;

        slides.forEach((slide, index) => {
            const distance = Math.abs(
                slide.offsetLeft - currentPosition
            );

            if (distance < minDistance) {
                minDistance = distance;
                currentIndex = index;
            }
        });

        const nextIndex = gsap.utils.clamp(
            0,
            slides.length - 1,
            currentIndex + direction
        );

        const targetPosition = Math.min(
            slides[nextIndex].offsetLeft,
            maxDistance
        );

        const targetScroll =
            trigger.start +
            (targetPosition / maxDistance) *
            (trigger.end - trigger.start);

        window.lenis
            ? window.lenis.scrollTo(targetScroll, { duration: 1 })
            : window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }

    nextBtn?.addEventListener("click", () => {
        moveServiceCard(1);
    });

    prevBtn?.addEventListener("click", () => {
        moveServiceCard(-1);
    });
}
