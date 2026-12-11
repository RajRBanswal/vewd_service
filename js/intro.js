export function initIntro() {
    return new Promise((resolve) => {
        const introEl = document.getElementById('cinematic-intro');

        // Sub-pages don't have the cinematic intro — skip straight through
        if (!introEl) {
            document.body.classList.remove('loading');
            resolve();
            return;
        }

        // Check if intro has played this session
        if (sessionStorage.getItem('vewd_intro_played')) {
            introEl.style.display = 'none';
            document.body.classList.remove('loading');
            resolve();
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                sessionStorage.setItem('vewd_intro_played', 'true');
                document.body.classList.remove('loading');
                resolve();
            }
        });

        // Ensure Lenis is stopped during intro
        document.body.style.overflow = 'hidden';

        tl.to('.intro-line', {
            width: '100%',
            duration: 1,
            ease: 'power3.inOut'
        })
        .to('.intro-logo', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out'
        })
        .to('.logo-path', {
            strokeDasharray: '300',
            strokeDashoffset: 0,
            duration: 1,
            ease: 'power2.inOut',
            onStart: () => {
                gsap.set('.logo-path', { strokeDasharray: '300', strokeDashoffset: '300' });
            }
        }, "-=0.5")
        .to('.intro-tagline', {
            opacity: 1,
            duration: 0.8,
            ease: 'power1.out'
        }, "-=0.2")
        .to('#cinematic-intro', {
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut',
            delay: 0.5
        })
        .set('#cinematic-intro', { display: 'none' })
        .to('body', { overflow: '' }); // Re-enable scroll
    });
}
