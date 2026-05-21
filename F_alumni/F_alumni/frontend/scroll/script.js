document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scrolling via Lenis
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const cardContainer = document.querySelector(".card-container");
    const stickyHeader = document.querySelector(".sticky-header h1");

    let isGapAnimationCompleted = false;
    let isFlipAnimationCompleted = false;

    function initAnimations() {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        // Reset flags on re-init
        isGapAnimationCompleted = false;
        isFlipAnimationCompleted = false;

        const mm = gsap.matchMedia();

        // Mobile: disable scroll animations, reset styles
        mm.add("(max-width: 999px)", () => {
            document
                .querySelectorAll(".card, .card-container, .sticky-header h1")
                .forEach((el) => (el.style = ""));
            return {};
        });

        // Desktop: full scroll-driven animation
        mm.add("(min-width: 1000px)", () => {
            ScrollTrigger.create({
                trigger: ".sticky",
                start: "top top",
                end: `+=${window.innerHeight * 4}px`,
                scrub: 1,
                pin: true,
                pinSpacing: true,
                onUpdate: (self) => {
                    const progress = self.progress;

                    // ── Header fade-in ──────────────────────────────────
                    if (progress >= 0.1 && progress <= 0.25) {
                        const hp = gsap.utils.mapRange(0.1, 0.25, 0, 1, progress);
                        gsap.set(stickyHeader, {
                            y: gsap.utils.mapRange(0, 1, 40, 0, hp),
                            opacity: gsap.utils.mapRange(0, 1, 0, 1, hp),
                        });
                    } else if (progress < 0.1) {
                        gsap.set(stickyHeader, { y: 40, opacity: 0 });
                    } else if (progress > 0.25) {
                        gsap.set(stickyHeader, { y: 0, opacity: 1 });
                    }

                    // ── Card container width shrink ─────────────────────
                    if (progress <= 0.25) {
                        const w = gsap.utils.mapRange(0, 0.25, 75, 60, progress);
                        gsap.set(cardContainer, { width: `${w}%` });
                    } else {
                        gsap.set(cardContainer, { width: "60%" });
                    }

                    // ── Gap open / close ────────────────────────────────
                    if (progress >= 0.35 && !isGapAnimationCompleted) {
                        gsap.to(cardContainer, {
                            gap: "20px",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        gsap.to(["#card-1", "#card-2", "#card-3"], {
                            borderRadius: "20px",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        isGapAnimationCompleted = true;
                    } else if (progress < 0.35 && isGapAnimationCompleted) {
                        gsap.to(cardContainer, {
                            gap: "0px",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        gsap.to("#card-1", {
                            borderRadius: "20px 0 0 20px",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        gsap.to("#card-2", {
                            borderRadius: "0px",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        gsap.to("#card-3", {
                            borderRadius: "0 20px 20px 0",
                            duration: 0.5,
                            ease: "power3.out",
                        });
                        isGapAnimationCompleted = false;
                    }

                    // ── Card flip ───────────────────────────────────────
                    if (progress >= 0.7 && !isFlipAnimationCompleted) {
                        gsap.to(".card", {
                            rotationY: 180,
                            duration: 0.75,
                            ease: "power3.inOut",
                            stagger: 0.1,
                        });
                        gsap.to(["#card-1", "#card-3"], {
                            rotationZ: (i) => [-15, 15][i],
                            duration: 0.75,
                            ease: "power3.inOut",
                        });
                        isFlipAnimationCompleted = true;
                    } else if (progress < 0.7 && isFlipAnimationCompleted) {
                        gsap.to(".card", {
                            rotationY: 0,
                            duration: 0.75,
                            ease: "power3.inOut",
                            stagger: -0.1,
                        });
                        gsap.to(["#card-1", "#card-3"], {
                            y: 0,
                            rotationZ: 0,
                            duration: 0.75,
                            ease: "power3.inOut",
                        });
                        isFlipAnimationCompleted = false;
                    }
                },
            });
        });
    }

    initAnimations();

    // Re-init on resize with debounce
    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(initAnimations, 250);
    });
});
