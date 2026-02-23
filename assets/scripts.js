/* ==================== DOM Elements ==================== */
const darkModeToggle = document.getElementById('darkModeToggle');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

/* ==================== Dark Mode Toggle (Bonus Feature) ==================== */
const initDarkMode = () => {
    // Check for saved preference or default to light mode
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }
};

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

/* ==================== Smooth Scrolling & Active Nav Link ==================== */
const updateActiveNavLink = () => {
    const scrollPosition = window.scrollY;
    
    navLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if (!section) return;
        
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(l => l.style.color = '');
            link.style.color = 'var(--primary-color)';
        }
    });
};

window.addEventListener('scroll', updateActiveNavLink);
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ==================== Animate Skill Bars on Scroll (Bonus Feature) ==================== */
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Generate random width between 60-95%
                const width = Math.floor(Math.random() * 35) + 60;
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => observer.observe(bar));
};

window.addEventListener('load', animateSkillBars);

/* ==================== Lazy Load Project Cards (Bonus Feature) ==================== */
const lazyLoadProjects = () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                entry.target.style.opacity = '0';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    projectCards.forEach(card => observer.observe(card));
};

window.addEventListener('load', lazyLoadProjects);

/* ==================== Form Handling (Bonus Feature) ==================== */
const handleFormSubmit = (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Show notification that form is not functional
    showNotification('This contact form is not currently functional. Please reach out via email or LinkedIn instead.', 'error');
};

/* ==================== Utility Functions ==================== */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const showNotification = (message, type = 'success') => {
    // Remove existing notification if present
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
};

/* ==================== Add Keyframe Animations ==================== */
const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
};

/* ==================== Scroll Animation for Sections ==================== */
const initScrollAnimations = () => {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
};

/* ==================== Typing Animation for Hero Title (Bonus Feature) ==================== */
const initHeroAnimation = () => {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    // Optional: Uncomment to enable typing animation
    /*
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    const type = () => {
        if (index < text.length) {
            heroTitle.textContent += text[index];
            index++;
            setTimeout(type, 50);
        }
    };
    
    setTimeout(type, 500);
    */
};

/* ==================== Debounce Helper ==================== */
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

/* ==================== Window Resize Handler ==================== */
const handleResize = debounce(() => {
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);

/* ==================== Initialize Everything ==================== */
const init = () => {
    initDarkMode();
    addAnimationStyles();
    initScrollAnimations();
    initHeroAnimation();
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    console.log('Portfolio page initialized successfully');
};

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/* ==================== Console Message ==================== */
console.log(
    '%c👋 Welcome to Andrew Hawkinson\'s Portfolio',
    'color: #667eea; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cThanks for visiting! Feel free to explore the code.',
    'color: #764ba2; font-size: 12px;'
);
