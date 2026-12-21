/**
 * FAQ Accordion functionality for services.html
 * Implements smooth expand/collapse with one-at-a-time behavior
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFAQ);
    } else {
        initFAQ();
    }

    function initFAQ() {
        const faqSection = document.querySelector('.srv-faq');
        if (!faqSection) return; // Exit if FAQ section doesn't exist

        const faqQuestions = faqSection.querySelectorAll('.srv-faq__question');
        
        // Add click handler to each question button
        faqQuestions.forEach(function(questionBtn) {
            questionBtn.addEventListener('click', function(e) {
                e.preventDefault();
                toggleFAQ(questionBtn, faqQuestions);
            });
        });
    }

    function toggleFAQ(clickedBtn, allButtons) {
        const clickedItem = clickedBtn.closest('.srv-faq__item');
        const clickedAnswer = clickedItem.querySelector('.srv-faq__answer');
        const clickedIcon = clickedBtn.querySelector('.srv-faq__icon i');
        const isCurrentlyOpen = clickedBtn.getAttribute('aria-expanded') === 'true';

        // Close all other items first (accordion behavior - only one open at a time)
        allButtons.forEach(function(btn) {
            if (btn !== clickedBtn) {
                const item = btn.closest('.srv-faq__item');
                const answer = item.querySelector('.srv-faq__answer');
                const icon = btn.querySelector('.srv-faq__icon i');
                
                btn.setAttribute('aria-expanded', 'false');
                answer.setAttribute('aria-hidden', 'true');
                answer.style.maxHeight = '0';
                answer.style.opacity = '0';
                item.classList.remove('is-open');
                
                // Change icon back to plus
                if (icon) {
                    icon.className = 'fas fa-plus';
                }
            }
        });

        // Toggle the clicked item
        if (isCurrentlyOpen) {
            // Close it
            clickedBtn.setAttribute('aria-expanded', 'false');
            clickedAnswer.setAttribute('aria-hidden', 'true');
            clickedAnswer.style.maxHeight = '0';
            clickedAnswer.style.opacity = '0';
            clickedItem.classList.remove('is-open');
            
            // Change icon to plus
            if (clickedIcon) {
                clickedIcon.className = 'fas fa-plus';
            }
        } else {
            // Open it
            clickedBtn.setAttribute('aria-expanded', 'true');
            clickedAnswer.setAttribute('aria-hidden', 'false');
            clickedItem.classList.add('is-open');
            
            // Calculate and set maxHeight for smooth animation
            const contentHeight = clickedAnswer.scrollHeight;
            clickedAnswer.style.maxHeight = contentHeight + 'px';
            clickedAnswer.style.opacity = '1';
            
            // Change icon to minus
            if (clickedIcon) {
                clickedIcon.className = 'fas fa-minus';
            }
        }
    }
})();
