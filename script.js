// This script utilizes the Intersection Observer API.
// It watches elements on the screen and adds the 'visible' class
// only when the user scrolls down to them, creating a smooth fade-in effect.

document.addEventListener("DOMContentLoaded", () => {
    // Grab all HTML elements that have the 'fade-in' class
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Triggers when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the CSS class that changes opacity from 0 to 1
                entry.target.classList.add('visible');
                // Stop observing once it has faded in
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Apply the observer to every element we grabbed
    fadeElements.forEach(element => {
        observer.observe(element);
    });
});