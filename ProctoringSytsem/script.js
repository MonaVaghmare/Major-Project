// Wait for the DOM to fully load before running JS
document.addEventListener('DOMContentLoaded', function() {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            // Toggle the menu visibility (flex for show, none for hide)
            navMenu.classList.toggle('hidden');
            // Optional: Add/remove a class for animation (e.g., slide-in)
            navMenu.classList.toggle('flex');
            navMenu.classList.toggle('flex-col');
            navMenu.classList.toggle('absolute');
            navMenu.classList.toggle('top-full');
            navMenu.classList.toggle('left-0');
            navMenu.classList.toggle('w-full');
            navMenu.classList.toggle('bg-white');
            navMenu.classList.toggle('shadow-md');
        });
    }

    // 2. Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Stop default link behavior
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start' // Align to top of viewport
                });
                // Close mobile menu after click (if open)
                if (navMenu && !navMenu.classList.contains('hidden')) {
                    navMenu.classList.add('hidden');
                }
            }
        });
    });

    // 3. CTA Button Click (Now Opens Sign Up Modal)
    const ctaBtn = document.querySelector('.cta-btn') || document.querySelector('#cta-signup-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            openSignupModal(); // Open the sign-up modal
        });
    }

    // 4. Login Modal Functionality
    const loginModal = document.getElementById('login-modal');
    const loginLink = document.getElementById('login-link');
    const closeLoginModalBtn = document.getElementById('close-modal');
    const loginForm = document.getElementById('login-form');
    const loginModalOverlay = document.getElementById('modal-overlay');

    // Function to open login modal
    function openLoginModal() {
        if (loginModal) {
            loginModal.classList.remove('hidden');
            loginModal.classList.add('flex');
        }
    }

    // Function to close login modal
    function closeLoginModal() {
        if (loginModal) {
            loginModal.classList.add('hidden');
            loginModal.classList.remove('flex');
        }
    }

    // Open login modal from nav "Login" link
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor behavior
            openLoginModal();
        });
    }

    // Close login modal on close button click
    if (closeLoginModalBtn) {
        closeLoginModalBtn.addEventListener('click', closeLoginModal);
    }

    // Close login modal on overlay click
    if (loginModalOverlay) {
        loginModalOverlay.addEventListener('click', closeLoginModal);
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent form from submitting to a new page

            // Basic validation
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!email || !password) {
                alert('Please fill in both email and password.');
                return;
            }

            // Placeholder: Simulate login (replace with your backend API call)
            alert(`Login attempt for: ${email}. (In your project, send this to your server for authentication.)`);
            
            // Close modal after submission
            closeLoginModal();
        });
    }

    // 5. Sign Up Modal Functionality
    const signupModal = document.getElementById('signup-modal');
    const signupLink = document.getElementById('signup-link');
    const closeSignupModalBtn = document.getElementById('close-signup-modal');
    const signupForm = document.getElementById('signup-form');
    const signupModalOverlay = document.getElementById('signup-modal-overlay');

    // Function to open sign-up modal
    function openSignupModal() {
        if (signupModal) {
            signupModal.classList.remove('hidden');
            signupModal.classList.add('flex');
        }
    }

    // Function to close sign-up modal
    function closeSignupModal() {
        if (signupModal) {
            signupModal.classList.add('hidden');
            signupModal.classList.remove('flex');
        }
    }

    // Open sign-up modal from nav "Sign Up" link
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor behavior
            openSignupModal();
        });
    }

    // Close sign-up modal on close button click
    if (closeSignupModalBtn) {
        closeSignupModalBtn.addEventListener('click', closeSignupModal);
    }

    // Close sign-up modal on overlay click
    if (signupModalOverlay) {
        signupModalOverlay.addEventListener('click', closeSignupModal);
    }

    // Handle sign-up form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent form from submitting to a new page

            // Basic validation
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value.trim();
            const confirmPassword = document.getElementById('confirm-password').value.trim();

            if (!email || !password || !confirmPassword) {
                alert('Please fill in all fields.');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match.');
                return;
            }

            if (password.length < 6) {
                alert('Password must be at least 6 characters long.');
                return;
            }

            // Placeholder: Simulate sign-up (replace with your backend API call)
            alert(`Sign-up attempt for: ${email}. (In your project, send this to your server to create an account.)`);
            
            // Close modal after submission
            closeSignupModal();
        });
    }

    // 6. Initialize Swiper for "How It Works" Section
    // Check if Swiper library is loaded and the swiper element exists
    if (typeof Swiper !== 'undefined' && document.querySelector('.how-to-swiper')) {
        var howToSwiper = new Swiper('.how-to-swiper', {
            // Basic settings for smooth animation like the reference site
            slidesPerView: 1, // Show 1 slide on mobile
            spaceBetween: 20,
            speed: 600, // Smooth transition speed (ms)
            loop: false, // Don't loop back to first slide (linear like reference)
            
            // Responsive breakpoints (show more slides on larger screens)
            breakpoints: {
                768: { // Tablet+
                    slidesPerView: 1.5,
                    spaceBetween: 30
                },
                1024: { // Desktop
                    slidesPerView: 2,
                    spaceBetween: 40
                }
            },
            
            // Navigation arrows (visible on desktop, hidden on mobile)
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            // Pagination dots (always visible)
            pagination: {
                el: '.swiper-pagination',
                clickable: true, // Click dots to jump
                dynamicBullets: true // Smaller dots for more slides
            },
            
            // Touch/swipe support (essential for mobile)
            touchRatio: 1,
            grabCursor: true, // Show grab hand on hover
            
            // Optional: Auto-play (uncomment to enable, like a demo)
            // autoplay: {
            //     delay: 3000, // 3 seconds per slide
            //     disableOnInteraction: false,
            // },
            
            // Effects (fade or slide—slide matches reference)
            effect: 'slide',
            
            // Keyboard and mousewheel support (optional, for accessibility)
            keyboard: {
                enabled: true,
            },
            mousewheel: {
                enabled: false, // Disable if you don't want wheel scrolling
            }
        });
    } else {
        console.warn('Swiper not loaded or .how-to-swiper not found. Check CDNs and HTML structure.');
    }
});
console.log('JS loaded successfully');
