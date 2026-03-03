document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    }

    if (mobileClose && navLinks) {
        mobileClose.addEventListener('click', () => {
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // 2. Mobile Dropdowns toggle
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function (e) {
            // Only affect mobile dimensions
            if (window.innerWidth <= 991) {
                // If clicking the link itself, prevent navigation if it's just a toggle
                if (e.target.tagName.toLowerCase() === 'a' && e.target.getAttribute('href') === '#') {
                    e.preventDefault();
                }
                this.classList.toggle('active');
            }
        });
    });

    // 3. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(212, 175, 55, 0.2)';
            header.style.backgroundColor = 'rgba(5, 5, 5, 1)';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(212, 175, 55, 0.15)';
            header.style.backgroundColor = 'rgba(10, 10, 10, 1)';
        }
    });

    // 4. Scroll Animation Observer (Fade In & Slide Up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once animated to keep the state
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => animateObserver.observe(el));
});
