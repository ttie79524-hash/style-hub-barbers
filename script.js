// StyleHub Barbers - Interactions and effects

window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.classList.add('is-hidden');
    }
});

// Header shrink / active state
const header = document.querySelector('.topbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Responsive mobile navigation
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        document.body.classList.toggle('menu-open', isOpen);
    });

    mainNav.querySelectorAll('a').forEach((anchor) => {
        anchor.addEventListener('click', () => {
            mainNav.classList.remove('open');
            document.body.classList.remove('menu-open');
        });
    });
}

// GSAP entrance motion
if (typeof gsap !== 'undefined') {
    gsap.from('.hero-title', {
        duration: 1.15,
        y: 40,
        opacity: 0,
        ease: 'power3.out',
    });

    gsap.from('.hero-subtitle', {
        duration: 1,
        delay: 0.15,
        y: 28,
        opacity: 0,
        ease: 'power3.out',
    });

    gsap.from('.hero-actions, .hero-stats', {
        duration: 0.9,
        delay: 0.35,
        y: 14,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    gsap.from('.hero-visual', {
        duration: 1.2,
        delay: 0.35,
        x: 22,
        opacity: 0,
        rotateY: -16,
        ease: 'power3.out',
    });
}

// IntersectionObserver for fade-in animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.18 });

document.querySelectorAll('.reveal').forEach((element) => {
    observer.observe(element);
});

// Smooth scroll active nav highlighting
const sections = Array.from(document.querySelectorAll('main section, section'));
function setActiveNav() {
    const currentPosition = window.scrollY + 180;
    let currentId = 'home';

    sections.forEach((section) => {
        if (section.offsetTop <= currentPosition) {
            currentId = section.getAttribute('id') || 'home';
        }
    });

    document.querySelectorAll('.main-nav a').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${currentId}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', setActiveNav);

// Scroll progress bar visual
const createScrollBar = () => {
    const bar = document.createElement('div');
    bar.className = 'scroll-bar';
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;z-index:1100;background:linear-gradient(90deg,var(--gold),var(--gold-bright));';
    document.body.appendChild(bar);

    const updateScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
        bar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', updateScroll);
};

createScrollBar();
