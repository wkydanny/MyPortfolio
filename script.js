// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme from localStorage
if(localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    if(html.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});
// Close mobile menu after clicking link
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// 3. Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 4. Back to Top Button
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if(window.scrollY > 400) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 5. Animate Skill Progress Bars on Scroll
const skillBars = document.querySelectorAll('.skill-bar');
const skillsSection = document.getElementById('skills');

function animateSkillBars() {
    const rect = skillsSection.getBoundingClientRect();
    if(rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }
}
window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// 6. Contact Form Submission Handler
const contactForm = document.getElementById('contactForm');
const formSuccessMsg = document.getElementById('formSuccess');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate form send (replace with backend API in production)
    setTimeout(() => {
        formSuccessMsg.classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => formSuccessMsg.classList.add('hidden'), 4000);
    }, 800);
});

// 7. Smooth active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(window.scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('text-accent');
        if(link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-accent');
        }
    });
});