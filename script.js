// Global Elements
const html = document.documentElement;
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const navbar = document.getElementById('mainNavbar');
const backToTopBtn = document.getElementById('backToTop');
const skillBars = document.querySelectorAll('.skill-bar');
const skillsSection = document.getElementById('skills');
const contactForm = document.getElementById('contactForm');
const formSuccessMsg = document.getElementById('formSuccess');
const navLinks = document.querySelectorAll('.nav-link-scroll');
const sections = document.querySelectorAll('section[id]');

// 1. Dark/Light Mode Toggle with localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('siteTheme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        body.classList.add('dark-mode');
    }
}
loadTheme();

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if(body.classList.contains('dark-mode')) {
        localStorage.setItem('siteTheme', 'dark');
    } else {
        localStorage.setItem('siteTheme', 'light');
    }
});

// 2. Navbar Scroll Shrink
window.addEventListener('scroll', () => {
    if(window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Back To Top Button Visibility
window.addEventListener('scroll', () => {
    if(window.scrollY > 400) {
        backToTopBtn.classList.remove('d-none');
    } else {
        backToTopBtn.classList.add('d-none');
    }
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({top:0, behavior:'smooth'});
});

// 4. Animate Skill Progress Bars When In View
function runSkillAnimation() {
    const rect = skillsSection.getBoundingClientRect();
    if(rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
        skillBars.forEach(bar => {
            const value = bar.getAttribute('data-value');
            bar.style.width = value + '%';
        });
    }
}
window.addEventListener('scroll', runSkillAnimation);
window.addEventListener('load', runSkillAnimation);

// 5. Contact Form Submit Simulation
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    setTimeout(() => {
        formSuccessMsg.classList.remove('d-none');
        contactForm.reset();
        setTimeout(() => formSuccessMsg.classList.add('d-none'), 4000);
    }, 800);
});

// 6. Active Nav Link Highlight on Scroll
window.addEventListener('scroll', () => {
    let currentId = '';
    sections.forEach(section => {
        const top = section.offsetTop - 150;
        const height = section.offsetHeight;
        if(window.scrollY >= top) {
            currentId = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('text-accent', 'fw-semibold');
        if(link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('text-accent', 'fw-semibold');
        }
    });
});

// 7. Close Bootstrap Mobile Nav After Click
document.querySelectorAll('.nav-link-scroll').forEach(link => {
    link.addEventListener('click', () => {
        const navCollapse = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
        if(navCollapse) navCollapse.hide();
    });
});