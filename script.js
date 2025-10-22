// THE MONARCH - JavaScript Interactions

document.addEventListener('DOMContentLoaded', () => {

    // Hero button click animation
    const heroButton = document.querySelector('.hero button');
    if (heroButton) {
        heroButton.addEventListener('mouseover', () => {
            heroButton.style.transform = 'scale(1.1)';
        });
        heroButton.addEventListener('mouseout', () => {
            heroButton.style.transform = 'scale(1)';
        });
    }

    // Simple welcome message on Home page
    if (window.location.pathname.includes('index.html')) {
        console.log('Welcome to The Monarch Fashion House website!');
    }

    // Form submission alert (Inquiries page)
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you for reaching out to The Monarch! We'll respond shortly.");
            form.reset();
        });
    }

});
