export function initAboutSlider() {
    const slides = document.querySelectorAll('.about-slide');
    if (slides.length <= 1) return; // No need to slide if 0 or 1 image

    let currentIndex = 0;
    
    // Ensure all slides are properly initialized
    slides.forEach((slide, index) => {
        if (slide.classList.contains('active')) {
            currentIndex = index;
        } else {
            slide.classList.remove('active', 'outgoing');
        }
    });

    setInterval(() => {
        const currentSlide = slides[currentIndex];
        
        // Next slide index
        currentIndex = (currentIndex + 1) % slides.length;
        const nextSlide = slides[currentIndex];
        
        // Remove active from current and add outgoing
        currentSlide.classList.remove('active');
        currentSlide.classList.add('outgoing');
        
        // Before making next active, reset its state instantly
        // Temporarily disable transition so it snaps to the incoming state seamlessly
        nextSlide.style.transition = 'none';
        nextSlide.classList.remove('outgoing'); 
        
        // Force reflow to apply the instant transform
        void nextSlide.offsetWidth;
        
        // Restore CSS transition
        nextSlide.style.transition = '';
        
        // Animate the next slide in
        nextSlide.classList.add('active');
    }, 3500);
}
