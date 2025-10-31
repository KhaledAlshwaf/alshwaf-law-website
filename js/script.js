// Sticky Header
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header && window.scrollY > 100) {
        header.classList.add('shrink');
    } else if (header) {
        header.classList.remove('shrink');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('#nav ul');

if (hamburger && navUl) {
    hamburger.addEventListener('click', function() {
        navUl.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function() {
            navUl.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Counter Animation
function animateCounter(element, target) {
    if (!element) return;
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 20);
}

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = entry.target.querySelectorAll('.stat h3');
            statElements.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target') || stat.textContent.replace('+', ''));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Testimonial Slider
let currentSlide = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (testimonials.length === 0) return;
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonials[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    if (testimonials.length === 0) return;
    currentSlide = (currentSlide + 1) % testimonials.length;
    showSlide(currentSlide);
}

if (dots.length > 0) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // Auto slide
    setInterval(nextSlide, 5000);
}

// Back to Top Button
const backToTopButton = document.getElementById('back-to-top');

if (backToTopButton) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Contact Form Validation and Submission
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;
        let errors = [];

        // Name validation
        if (name.length < 2) {
            errors.push('Name must be at least 2 characters long.');
            isValid = false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Please enter a valid email address.');
            isValid = false;
        }

        // Message validation
        if (message.length < 10) {
            errors.push('Message must be at least 10 characters long.');
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please correct the following errors:\n' + errors.join('\n'));
        }
    });
}

// Form validation for login and signup
function validateForm(formType) {
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    if (!email || !password) return false;

    const emailValue = email.value;
    const passwordValue = password.value;
    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        alert('Please enter a valid email address.');
        isValid = false;
    }

    // Password validation
    if (passwordValue.length < 6) {
        alert('Password must be at least 6 characters long.');
        isValid = false;
    }

    if (formType === 'signup') {
        const confirmPassword = document.getElementById('confirm-password');
        if (confirmPassword && passwordValue !== confirmPassword.value) {
            alert('Passwords do not match.');
            isValid = false;
        }
    }

    return isValid;
}

// Page load animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');

    // Add animation classes to elements
    document.querySelectorAll('.hero-content, .about-content, .practice-grid, .contact-content').forEach(el => {
        el.classList.add('fade-in-up');
    });
});

// Add CSS for fade-in-up animation
const style = document.createElement('style');
style.textContent = `
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .loaded .fade-in-up {
        opacity: 1;
        transform: translateY(0);
    }

    .animate {
        animation: fadeInUp 0.6s ease-out forwards;
    }
`;
document.head.appendChild(style);
