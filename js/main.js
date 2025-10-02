// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const allNavLinks = document.querySelectorAll('.nav-links a'); // Get all navigation anchor tags

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times'); // For an 'X' icon
        });
    }

    // --- Active Nav Link Highlighting ---
    const currentPath = window.location.pathname.split('/').pop(); // Get current file name (e.g., "index.html")

    allNavLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active-nav-link'); // Add a class for active link
        }
    });

    // Add your dark mode toggle logic here later
    // const darkModeToggle = document.getElementById('dark-mode-toggle');
    // if (darkModeToggle) {
    //     darkModeToggle.addEventListener('click', () => {
    //         document.body.classList.toggle('dark-mode');
    //     });
    // }
});