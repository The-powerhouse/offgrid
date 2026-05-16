// Preloader Animation with GSAP
document.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    // Get elements
    const slash = document.querySelector('.preloader-text .slash');
    const off = document.querySelector('.preloader-text .off');
    const grid = document.querySelector('.preloader-text .grid');
    const preloader = document.querySelector('.preloader');

    // Animation sequence
    // 1. Slash blinks 3 times
    tl.set(slash, { opacity: 1 })
        .to(slash, {
            opacity: 0,
            repeat: 3,
            yoyo: true,
            duration: 0.2
        })

        // 2. OFF comes from right to left
        .fromTo(off,
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            '+=0.2'
        )

        // 3. GRID comes from left to right
        .fromTo(grid,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            '<0.1'
        )

        // 4. Preloader slides up and hides
        .to(preloader, {
            y: '-100%',
            duration: 0.8,
            ease: 'power3.inOut',
            delay: 0.5
        })
        .set(preloader, { display: 'none' })

        // 5. Animate container inner elements
        .fromTo(['.sidebar > *', '.image-stack > .card'],
            { y: -50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'power3.inOut'
            },
            '-=0.5'
        );
});
