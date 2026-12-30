/* ============================================================
   VIBE ACADEMY - INTERACTIVE FUNCTIONALITY
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

    // FAQ Accordion - Only One Open At A Time
    const faqToggles = document.querySelectorAll('.vibe-faq-toggle');
    
    faqToggles.forEach(button => {
        // Handle click events
        button.addEventListener('click', function(e) {
            e.preventDefault();
            handleFAQToggle(this, faqToggles);
        });
        
        // Handle keyboard events (Enter and Space)
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleFAQToggle(this, faqToggles);
            }
        });
    });
    
    function handleFAQToggle(clickedButton, allButtons) {
        const contentId = clickedButton.getAttribute('aria-controls');
        const content = document.getElementById(contentId);
        const isCurrentlyExpanded = clickedButton.getAttribute('aria-expanded') === 'true';
        
        // Close all other FAQ items
        allButtons.forEach(button => {
            if (button !== clickedButton) {
                const otherId = button.getAttribute('aria-controls');
                const otherContent = document.getElementById(otherId);
                
                // Close the content
                if (otherContent) {
                    otherContent.hidden = true;
                }
                
                // Update aria-expanded attribute (CSS handles icon rotation)
                button.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Toggle the clicked item
        if (isCurrentlyExpanded) {
            // Close it
            if (content) {
                content.hidden = true;
            }
            clickedButton.setAttribute('aria-expanded', 'false');
        } else {
            // Open it
            if (content) {
                content.hidden = false;
            }
            clickedButton.setAttribute('aria-expanded', 'true');
        }
    }

    // ----- Back to Top Button -----
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        // Show/hide button based on scroll position
        const toggleBackToTop = () => {
            const scrollY = window.scrollY;
            if (scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        };
        
        // Initial check
        toggleBackToTop();
        
        // Throttled scroll listener
        let scrollTicking = false;
        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                window.requestAnimationFrame(() => {
                    toggleBackToTop();
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        });
        
        // Click to scroll to top
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Keyboard support (Enter and Space)
        backToTopBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    }
    
});

