/**
 * Services Hero Initialization
 * Handles services page hero section visibility and animations
 * Ensures content is always visible and responsive
 */

(() => {
    'use strict';

    // ============================================================
    // SERVICES HERO - IMMEDIATE VISIBILITY FIX
    // ============================================================
    const initServicesHero = () => {
        // Find all services hero elements
        const servicesHeroSection = document.querySelector('.services-hero');
        const servicesHeroContent = document.querySelector('.services-hero__content');
        const servicesHeroVisual = document.querySelector('.services-hero__visual');
        const servicesHeroEyebrow = document.querySelector('.services-hero__eyebrow');
        const servicesHeroHeading = document.querySelector('.services-hero__heading');
        const servicesHeroDescription = document.querySelector('.services-hero__description');
        const servicesHeroActions = document.querySelector('.services-hero__actions');
        const servicesEcosystem = document.querySelector('.services-hero__ecosystem');
        const ecosystemNodes = document.querySelectorAll('.ecosystem__node');
        const ecosystemHub = document.querySelector('.ecosystem__hub');

        // If services hero doesn't exist, skip initialization
        if (!servicesHeroSection) {
            return;
        }

        console.log('🚀 Services Hero: Initializing...');

        // Collect all elements that need to be visible
        const allElements = [
            servicesHeroContent,
            servicesHeroVisual,
            servicesHeroEyebrow,
            servicesHeroHeading,
            servicesHeroDescription,
            servicesHeroActions,
            servicesEcosystem,
            ecosystemHub
        ];

        // Add ecosystem nodes to the array
        ecosystemNodes.forEach(node => allElements.push(node));

        // CRITICAL FIX: Ensure all elements are visible immediately
        // Remove any opacity/transform that might be hiding them
        allElements.forEach(el => {
            if (el) {
                // Clear any inline styles that might hide the element
                el.style.opacity = '1';
                el.style.visibility = 'visible';
                el.style.display = '';
                // Clear any transforms that might move elements off-screen
                el.style.transform = 'none';
            }
        });

        // Also ensure the section itself is visible
        servicesHeroSection.style.opacity = '1';
        servicesHeroSection.style.visibility = 'visible';
        servicesHeroSection.style.display = '';

        console.log('✓ Services Hero: All elements set to visible');

        // Optional: Add subtle entrance animations that don't risk hiding content
        // Only add animations AFTER ensuring visibility
        const addEntranceAnimations = () => {
            const contentElements = [
                { el: servicesHeroEyebrow, delay: 0 },
                { el: servicesHeroHeading, delay: 100 },
                { el: servicesHeroDescription, delay: 200 },
                { el: servicesHeroActions, delay: 300 }
            ];

            const visualElements = [
                { el: ecosystemHub, delay: 0 },
                ...Array.from(ecosystemNodes).map((node, index) => ({ el: node, delay: 100 * (index + 1) }))
            ];

            // Set initial state for animations (subtle, with opacity starting at 0.8 not 0)
            [...contentElements, ...visualElements].forEach(({ el }) => {
                if (el) {
                    el.style.opacity = '0.8'; // Start visible but slightly faded
                    el.style.transform = 'translateY(10px)'; // Minimal movement
                    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                }
            });

            // Trigger animations after a small delay
            setTimeout(() => {
                [...contentElements, ...visualElements].forEach(({ el, delay }) => {
                    if (el) {
                        setTimeout(() => {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }, delay);
                    }
                });
            }, 50);

            console.log('✓ Services Hero: Entrance animations applied');
        };

        // Apply animations only if reduced motion is not preferred
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) {
            addEntranceAnimations();
        } else {
            console.log('ℹ Services Hero: Animations skipped (reduced motion preferred)');
        }

        // Add interaction enhancements
        const addInteractions = () => {
            // Enhanced node hover effects
            ecosystemNodes.forEach(node => {
                const nodeIcon = node.querySelector('.node__icon');
                if (nodeIcon) {
                    node.addEventListener('mouseenter', () => {
                        nodeIcon.style.transform = 'scale(1.1)';
                        nodeIcon.style.transition = 'transform 0.3s ease';
                    });

                    node.addEventListener('mouseleave', () => {
                        nodeIcon.style.transform = 'scale(1)';
                    });
                }
            });

            // Hub pulse interaction
            if (ecosystemHub) {
                ecosystemHub.addEventListener('mouseenter', () => {
                    ecosystemHub.style.transform = 'translate(-50%, -50%) scale(1.05)';
                    ecosystemHub.style.transition = 'transform 0.3s ease';
                });

                ecosystemHub.addEventListener('mouseleave', () => {
                    ecosystemHub.style.transform = 'translate(-50%, -50%) scale(1)';
                });
            }

            console.log('✓ Services Hero: Interactions added');
        };

        addInteractions();

        // Responsive check
        const checkResponsive = () => {
            const isMobile = window.innerWidth <= 768;
            if (isMobile) {
                // Ensure mobile-specific styles don't hide content
                if (servicesHeroContent) {
                    servicesHeroContent.style.textAlign = 'center';
                }
                if (servicesHeroActions) {
                    servicesHeroActions.style.justifyContent = 'center';
                }
            }
        };

        checkResponsive();
        window.addEventListener('resize', checkResponsive);

        console.log('✓ Services Hero: Fully initialized and visible');
    };

    // ============================================================
    // INITIALIZE ON DOM READY
    // ============================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initServicesHero);
    } else {
        // DOM already loaded, run immediately
        initServicesHero();
    }

    // Also run immediately in case of race condition
    initServicesHero();

})();
