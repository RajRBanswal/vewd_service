// js/services-vanilla-animations.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Load Experience
    document.body.classList.add('vanilla-loaded');

    // 2. 3D Hero Parallax & 5. Mouse Light Follow
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const percentX = (x / window.innerWidth) * 100;
        const percentY = (y / window.innerHeight) * 100;

        // Hero Parallax
        const parallaxElements = document.querySelectorAll('.hero-parallax-layer');
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-speed') || 5;
            const xOffset = (centerX - x) * (speed / 100);
            const yOffset = (centerY - y) * (speed / 100);
            el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });

        // Mouse light in premium cards
        const cards = document.querySelectorAll('.premium-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardX = x - rect.left;
            const cardY = y - rect.top;
            card.style.setProperty('--mouse-x', `${cardX}px`);
            card.style.setProperty('--mouse-y', `${cardY}px`);
        });
    });

    // 15. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active')); // Close others
            if (!isActive) item.classList.add('active');
        });
    });

    // 17. Process Timeline Scroll
    const timelineProgress = document.querySelector('.timeline-progress');
    if (timelineProgress) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            timelineProgress.style.height = scrolled + '%';
        });
    }
});
