/* ============================================================
   XOHUB SOLUTIONS - PORTFOLIO FAQ ACCORDION 2027
   Accessible Accordion Implementation
   WCAG 2.1 AA Compliant
   ============================================================ */

(function() {
    'use strict';

    // Initialize FAQ accordion on DOM ready
    document.addEventListener('DOMContentLoaded', initFAQAccordion);

    function initFAQAccordion() {
        const buttons = document.querySelectorAll('.xh-portfolio-faq__button');
        
        buttons.forEach((button, index) => {
            // Set up aria attributes
            button.setAttribute('aria-expanded', 'false');
            
            // Get corresponding panel
            const panel = button.nextElementSibling;
            if (panel && panel.classList.contains('xh-portfolio-faq__panel')) {
                panel.setAttribute('aria-hidden', 'true');
                panel.id = `xh-faq-panel-${index}`;
                button.setAttribute('aria-controls', `xh-faq-panel-${index}`);
                
                // Add click handler
                button.addEventListener('click', (e) => togglePanel(e, button, panel));
                
                // Add keyboard support
                button.addEventListener('keydown', (e) => handleKeydown(e, button, panel, buttons));
            }
        });
    }

    function togglePanel(event, button, panel) {
        event.preventDefault();
        
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        
        // Close panel if already open
        if (isExpanded) {
            closePanel(button, panel);
        } else {
            // Open panel
            openPanel(button, panel);
        }
    }

    function openPanel(button, panel) {
        button.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-hidden', 'false');
    }

    function closePanel(button, panel) {
        button.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');
    }

    function handleKeydown(event, button, panel, allButtons) {
        const key = event.key;
        const buttonIndex = Array.from(allButtons).indexOf(button);
        
        switch (key) {
            case 'Enter':
            case ' ':
                event.preventDefault();
                togglePanel(event, button, panel);
                break;
            
            case 'ArrowDown':
                event.preventDefault();
                // Focus next button
                const nextButton = allButtons[buttonIndex + 1];
                if (nextButton) {
                    nextButton.focus();
                }
                break;
            
            case 'ArrowUp':
                event.preventDefault();
                // Focus previous button
                const prevButton = allButtons[buttonIndex - 1];
                if (prevButton) {
                    prevButton.focus();
                }
                break;
            
            case 'Home':
                event.preventDefault();
                allButtons[0].focus();
                break;
            
            case 'End':
                event.preventDefault();
                allButtons[allButtons.length - 1].focus();
                break;
        }
    }

})();
