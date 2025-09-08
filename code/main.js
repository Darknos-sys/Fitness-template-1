document.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.getElementById('main-nav');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMobileMenuButton = document.getElementById('close-mobile-menu-button');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileNavLinks = mobileMenu.querySelectorAll('ul li a'); // Get all links inside the sidebar

    // Function to open the mobile menu
    const openMobileMenu = () => {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        mobileMenuOverlay.classList.remove('hidden');
    };

    // Function to close the mobile menu
    const closeMobileMenu = () => {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
        mobileMenuOverlay.classList.add('hidden');
    };

    // Toggle mobile menu on button click
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', openMobileMenu);
    }

    // Close mobile menu on close button click
    if (closeMobileMenuButton) {
        closeMobileMenuButton.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu when clicking on overlay
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu when a navigation link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Change nav background on scroll
    if (mainNav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Adjust scroll threshold as needed
                mainNav.classList.remove('bg-transparent', 'backdrop-blur-none');
                mainNav.classList.add('bg-bgBlack/50', 'backdrop-blur-md');
            } else {
                mainNav.classList.remove('bg-bgBlack/50', 'backdrop-blur-md');
                mainNav.classList.add('bg-transparent', 'backdrop-blur-none');
            }
        });
    }
});
