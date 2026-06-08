/* =========================================
   Pragati Kumari | Portfolio JavaScript
   Smooth scroll, animations, and interactions
   ========================================= */

// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 900,
        easing: 'ease-in-out',
        once: true,
        offset: 80
    });
});

/* ---------- Mobile Menu Toggle ---------- */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ---------- Active Nav Link on Scroll ---------- */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector('.nav-link[href*=' + sectionId + ']');

        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

/* ---------- Sticky Header Shadow on Scroll ---------- */
const header = document.querySelector('.header');

function updateHeader() {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 25px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.06)';
    }
}

window.addEventListener('scroll', updateHeader);

/* ---------- Scroll to Top Button ---------- */
const scrollTopBtn = document.getElementById('scrollTop');

function updateScrollTopBtn() {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
}

window.addEventListener('scroll', updateScrollTopBtn);

scrollTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Typewriter Effect ---------- */
const typewriter = document.getElementById('typewriter');
const phrases = [
    'Second-year College Student',
    'Frontend Developer',
    'Lifelong Learner',
    'Social Impact Enthusiast'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
        typewriter.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriter.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === current.length) {
        typeSpeed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 300;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typewriter effect when page loads
if (typewriter) {
    setTimeout(typeEffect, 1000);
}

/* ---------- Smooth Scroll for Anchor Links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId.length < 2) return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ---------- Contact Form Handling ---------- */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    if (!name || !email || !subject || !message) {
        formStatus.style.color = '#ff6b6b';
        formStatus.textContent = 'Please fill in all fields.';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formStatus.style.color = '#ff6b6b';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
    }

    // Simulate form submission
    formStatus.style.color = '#00b894';
    formStatus.textContent = 'Thank you! Your message has been sent successfully.';

    contactForm.reset();

    setTimeout(() => {
        formStatus.textContent = '';
    }, 5000);
});

/* ---------- Reveal on Scroll (fallback) ---------- */
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ---------- Counter Animation for Stats ---------- */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-item h3');
    counters.forEach(counter => {
        const text = counter.textContent;
        const match = text.match(/(\d+)/);
        if (!match) return;

        const target = parseInt(match[0]);
        const suffix = text.replace(match[0], '').trim();
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 40));
        const duration = 1500;
        const stepTime = duration / (target / increment);

        const update = () => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + '+' + (suffix ? ' ' + suffix : '');
            } else {
                counter.textContent = current + '+' + (suffix ? ' ' + suffix : '');
                setTimeout(update, stepTime);
            }
        };
        update();
    });
}

// Trigger counter animation when about section is visible
let countersAnimated = false;
const aboutSection = document.getElementById('about');
if (aboutSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });
    observer.observe(aboutSection);
}

/* ---------- Header Hide on Scroll Down / Show on Scroll Up ---------- */
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.top = '0';
        return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        header.style.top = '-80px';
    } else {
        // Scrolling up
        header.style.top = '0';
    }
    lastScroll = currentScroll;
});

/* ---------- Console Greeting ---------- */
console.log(
    '%c👋 Hello there!',
    'color: #6c5ce7; font-size: 24px; font-weight: bold;'
);
console.log(
    '%cWelcome to Pragati Kumari\'s Portfolio',
    'color: #ff6b9d; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cInterested in working together? Let\'s connect!',
    'color: #00cec9; font-size: 14px;'
);
