export function initTransitions() {
    const mask = document.getElementById('v-transition-mask');
    const links = document.querySelectorAll('a[href^="#"]');
    
    // Page internal links (smooth scroll with lenis, but we also want the V transition)
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                
                // Trigger V transition
                gsap.to(mask, {
                    width: '300vw',
                    height: '300vw',
                    duration: 0.8,
                    ease: 'power3.inOut',
                    onComplete: () => {
                        // Actually scroll to target
                        window.lenis.scrollTo(targetId, { immediate: true });
                        
                        // Shrink back
                        gsap.to(mask, {
                            width: 0,
                            height: 0,
                            duration: 0.8,
                            ease: 'power3.inOut'
                        });
                    }
                });
            }
        });
    });
}
