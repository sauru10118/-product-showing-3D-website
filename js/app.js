/* ============================================================
   MASTER SAURAV SHOP — Main Application Script
   Hero Animations, Particles & Curtain Scroll Effects
   ============================================================ */

(function () {
    'use strict';

    // Wait for DOM
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initParticles();
        initHeroAnimations();
        initCurtainScroll();
    }

    /* ─────────────────────────────────────────────
       PARTICLE SYSTEM (Hero Background)
       ───────────────────────────────────────────── */
    function initParticles() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let particles = [];
        let animFrameId;
        const PARTICLE_COUNT = 60;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.5 + 0.1,
                hue: 40 + Math.random() * 20, // Gold hues
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: 0.01 + Math.random() * 0.02
            };
        }

        function initParticleArray() {
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push(createParticle());
            }
        }

        function drawParticle(p) {
            const glowOpacity = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse));
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${glowOpacity})`;
            ctx.fill();

            // Glow effect
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${glowOpacity * 0.15})`;
            ctx.fill();
        }

        function updateParticle(p) {
            p.x += p.speedX;
            p.y += p.speedY;
            p.pulse += p.pulseSpeed;

            // Wrap around
            if (p.x < -10) p.x = canvas.width + 10;
            if (p.x > canvas.width + 10) p.x = -10;
            if (p.y < -10) p.y = canvas.height + 10;
            if (p.y > canvas.height + 10) p.y = -10;
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        const opacity = (1 - dist / 150) * 0.08;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `hsla(45, 70%, 60%, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                updateParticle(p);
                drawParticle(p);
            });
            drawConnections();
            animFrameId = requestAnimationFrame(animate);
        }

        resize();
        initParticleArray();
        animate();

        window.addEventListener('resize', () => {
            resize();
        });
    }

    /* ─────────────────────────────────────────────
       HERO ENTRANCE ANIMATIONS
       ───────────────────────────────────────────── */
    function initHeroAnimations() {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Corner frames fade in
        tl.to('.corner-frame', {
            opacity: 0.6,
            duration: 1.5,
            stagger: 0.1
        }, 0.3);

        // "Welcome to" slides up
        tl.to('.welcome-text', {
            y: 0,
            opacity: 1,
            duration: 1,
        }, 0.6);

        // Letters animate in one by one
        tl.to('.letter', {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'back.out(1.7)'
        }, 0.9);

        // "Shop" slides up
        tl.to('.shop-text', {
            y: 0,
            opacity: 1,
            duration: 1,
        }, 1.6);

        // Divider line expands
        tl.add(() => {
            document.getElementById('divider-line').classList.add('active');
        }, 2.0);

        // Tagline fades in
        tl.to('.tagline', {
            y: 0,
            opacity: 1,
            duration: 1,
        }, 2.2);

        // Scroll indicator
        tl.to('.scroll-indicator', {
            opacity: 1,
            duration: 1,
        }, 2.8);
    }

    /* ─────────────────────────────────────────────
       CURTAIN SCROLL ANIMATION
       ───────────────────────────────────────────── */
    function initCurtainScroll() {
        gsap.registerPlugin(ScrollTrigger);

        const showcaseSection = document.getElementById('showcase-section');
        if (!showcaseSection) return;

        // Clear CSS transforms — let GSAP take full control
        gsap.set('#curtain-left', { clearProps: 'transform', x: '-105%' });
        gsap.set('#curtain-right', { clearProps: 'transform', x: '105%' });
        gsap.set('#watch-canvas-container', { opacity: 0 });
        gsap.set('#watch-info', { opacity: 0, y: 30 });
        gsap.set('#watch-controls-hint', { opacity: 0 });
        gsap.set('#reveal-text', { opacity: 0 });

        // Main curtain timeline — pinned showcase section
        const curtainTL = gsap.timeline({
            scrollTrigger: {
                trigger: '#showcase-section',
                start: 'top top',
                end: '+=3500',
                pin: true,
                scrub: 1.0, // Smooth interpolation lag
                anticipatePin: 1,
            }
        });

        // Phase 1: Curtains close smoothly across full width
        curtainTL
            .to('#curtain-left', {
                x: '0%',
                duration: 1.0,
                ease: 'power2.inOut'
            }, 0)
            .to('#curtain-right', {
                x: '0%',
                duration: 1.0,
                ease: 'power2.inOut'
            }, 0);

        // Phase 2: While curtains are closed, fade in the watch behind them
        curtainTL
            .to('#watch-canvas-container', {
                opacity: 1,
                duration: 0.2,
            }, 1.05);

        // Phase 3: Reveal text appears while curtains are closed
        curtainTL
            .to('#reveal-text', {
                opacity: 1,
                duration: 0.3,
                ease: 'power2.out'
            }, 1.1)
            .to('#reveal-text', {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in'
            }, 1.6);

        // Phase 4: Curtains open smoothly back off-screen
        curtainTL
            .to('#curtain-left', {
                x: '-105%',
                duration: 1.2,
                ease: 'power2.inOut'
            }, 2.0)
            .to('#curtain-right', {
                x: '105%',
                duration: 1.2,
                ease: 'power2.inOut'
            }, 2.0);

        // Phase 5: Watch info and controls fade in after curtains open
        curtainTL
            .to('#watch-info', {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: 'power2.out'
            }, 2.5)
            .to('#watch-controls-hint', {
                opacity: 1,
                duration: 0.3,
                ease: 'power2.out'
            }, 2.7);

        // Hero content fades out as user scrolls away from hero
        gsap.to('.hero-content', {
            y: -100,
            opacity: 0,
            scrollTrigger: {
                trigger: '#hero',
                start: 'center center',
                end: 'bottom top',
                scrub: true
            }
        });

        gsap.to('.scroll-indicator', {
            opacity: 0,
            scrollTrigger: {
                trigger: '#hero',
                start: '70% center',
                end: '90% center',
                scrub: true
            }
        });
    }

})();
