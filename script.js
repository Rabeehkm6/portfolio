document.addEventListener('DOMContentLoaded', () => {
    // 1. Get all the links on the front face that should trigger the flip.
    const projectLinkTriggers = document.querySelectorAll('.project-link-trigger');

    projectLinkTriggers.forEach(link => {
        link.addEventListener('click', (event) => {
            // Prevent the default link behavior (navigating to "#")
            event.preventDefault(); 
            
            // Stop the click event from "bubbling up" to the card-inner parent,
            // which would otherwise prevent the manual flip below.
            event.stopPropagation(); 
            
            // Find the immediate parent card-inner element to control the rotation
            const cardInner = link.closest('.card-inner');

            if (cardInner) {
                // Manually set the transform to flip the card
                cardInner.style.transform = 'rotateY(180deg)';
            }
        });
    });

    // 2. Manage the flip back behavior on mouse leave (hover out)
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        const cardInner = card.querySelector('.card-inner');

        // Add a mouseenter listener to the *project-card* to manually flip to the back (for general hover)
        card.addEventListener('mouseenter', () => {
            // Only flip if it's not already flipped (e.g., if user clicked to flip)
            if (cardInner.style.transform !== 'rotateY(180deg)') {
                cardInner.style.transform = 'rotateY(180deg)';
            }
        });

        // Add a mouseleave listener to the *project-card* (the outer container)
        card.addEventListener('mouseleave', () => {
            // Flip the card back to the front face on mouse leave
            cardInner.style.transform = 'rotateY(0deg)';
        });
    });

    // 3. Prevent the functional links on the back from flipping the card back immediately when clicked.
    const functionalLinks = document.querySelectorAll('.back-link');
    functionalLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Ensure the link opens the URL but doesn't flip the card back on click
            event.stopPropagation(); 
            // The default link behavior (opening the URL in a new tab due to target="_blank") is allowed to happen.
        });
    });
    
    // 4. Contact Form Success Message (Optional Enhancement)
    const contactForm = document.querySelector('.contact-form');
    const successMessage = document.querySelector('.success-message');
    
    if (contactForm && successMessage) {
        contactForm.addEventListener('submit', (event) => {
            // This assumes you are using Formspree or a similar service
            // that handles the actual submission. This is client-side visual feedback.
            
            // Wait a moment for the form to attempt submission, then show success
            setTimeout(() => {
                // Reset form fields
                contactForm.reset();
                
                // Show the success message
                successMessage.removeAttribute('hidden');
                
                // Hide the message after a few seconds
                setTimeout(() => {
                    successMessage.setAttribute('hidden', '');
                }, 5000); // Hide after 5 seconds
                
            }, 100); 
            
            // Note: For a real Formspree integration, you'd use fetch() to handle the response
            // to ensure the message only shows on *successful* submission.
        });
    }
});