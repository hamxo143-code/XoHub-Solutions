/**
 * XOHUB Solutions - Portfolio Projects Section Filtering
 * Handles project filter functionality for Section 02
 * Lightweight, dependency-free JavaScript
 */

(function() {
    'use strict';

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolioFilters);
    } else {
        initPortfolioFilters();
    }

    function initPortfolioFilters() {
        const filterButtons = document.querySelectorAll('.xh-portfolio-projects__filter-btn');
        const projectCards = document.querySelectorAll('.xh-portfolio-projects__project-card');

        if (!filterButtons.length || !projectCards.length) {
            console.warn('Portfolio filter elements not found');
            return;
        }

        // Add click listeners to filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const selectedFilter = this.getAttribute('data-filter');
                
                // Update active state
                filterButtons.forEach(btn => {
                    btn.classList.remove('xh-portfolio-projects__filter-btn--active');
                });
                this.classList.add('xh-portfolio-projects__filter-btn--active');

                // Filter projects
                filterProjects(selectedFilter, projectCards);
            });
        });

        // Set initial active state
        const allButton = Array.from(filterButtons).find(btn => btn.getAttribute('data-filter') === 'all');
        if (allButton) {
            allButton.classList.add('xh-portfolio-projects__filter-btn--active');
        }
    }

    function filterProjects(filter, projectCards) {
        projectCards.forEach(card => {
            const projectCategories = card.getAttribute('data-categories');
            
            if (!projectCategories) {
                console.warn('Project card missing data-categories attribute', card);
                return;
            }

            const categories = projectCategories.split(',').map(cat => cat.trim());
            const shouldShow = filter === 'all' || categories.includes(filter);

            if (shouldShow) {
                // Show card
                card.classList.remove('hidden');
                // Add fade-in animation
                card.style.animation = 'none';
                // Trigger reflow to restart animation
                void card.offsetWidth;
                card.classList.add('fade-in');
                card.style.animation = '';
            } else {
                // Hide card
                card.classList.add('fade-out');
                // Hide after animation completes
                setTimeout(() => {
                    card.classList.add('hidden');
                    card.classList.remove('fade-out', 'fade-in');
                }, 300);
            }
        });
    }
})();
