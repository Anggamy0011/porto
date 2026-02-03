// Anti-Gravity Portfolio JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeParallaxLibrary(); // Real Parallax (Rellax.js)
    initializeParallax(); // Existing mouse move parallax
    initializeCustomCursor();
    initializeScrollAnimations();
    initializeContactForm();
    initializeIntersectionObserver();
    initializeGlitchEffect();
    initializeFloatingCube();
    initializeTypingEffect();
    initializeSkillAnimations();
});

// Initialize Rellax Library
function initializeParallaxLibrary() {
    if (typeof Rellax !== 'undefined') {
        new Rellax('.rellax-bg', {
            center: true
        });
    }
}

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Check window size and adjust cursor mode
    function checkWindowSizeAndCursorMode() {
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
            initializeDefaultCursor();
        } else {
            // Only initialize custom cursor on desktop
            if (!document.querySelector('.custom-cursor')) {
                initializeCustomCursor();
            } else {
                // Ensure it's active
                const cursor = document.querySelector('.custom-cursor');
                cursor.style.display = 'block';
                document.body.style.cursor = 'none';
            }
        }
    }

    function initializeDefaultCursor() {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.display = 'none';
        }
        document.body.style.cursor = 'auto';
        document.querySelectorAll('a, button, .btn-primary, .btn-secondary').forEach(el => {
            el.style.cursor = 'pointer';
        });
    }

    // Listen for window resize
    window.addEventListener('resize', checkWindowSizeAndCursorMode);
    checkWindowSizeAndCursorMode();

    // Smooth scroll with offset
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offset = 80; // Navigation height offset
                const targetPosition = targetSection.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link based on scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Parallax scrolling effect
function initializeParallax() {
    const parallaxElements = document.querySelectorAll('.float-element, .floating-cube');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach((element, index) => {
            const speed = element.dataset.speed || 1;
            const yPos = -(scrolled * speed / 10);
            element.style.transform = `translateY(${yPos}px) rotate(${yPos / 2}deg)`;
        });
    });
}

// Custom cursor implementation
function initializeCustomCursor() {
    // Create cursor element if it doesn't exist
    let cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        cursor = document.createElement('div');
        cursor.classList.add('custom-cursor');
        document.body.appendChild(cursor);
    }

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let isMouseMoving = false;

    let lastMouseX = 0;
    let lastMouseY = 0;
    let lastTimestamp = 0;

    document.addEventListener('mousemove', (e) => {
        const currentTimestamp = Date.now();
        const timeDelta = currentTimestamp - lastTimestamp;

        // Update position immediately for responsiveness
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!cursor.classList.contains('active')) {
            cursor.classList.add('active');
        }

        // Only animate if there's significant movement and time has passed
        const deltaX = Math.abs(mouseX - lastMouseX);
        const deltaY = Math.abs(mouseY - lastMouseY);

        if (deltaX > 1 || deltaY > 1 || timeDelta > 16) {
            requestAnimationFrame(() => {
                animateCursor();
            });
        }

        lastMouseX = mouseX;
        lastMouseY = mouseY;
        lastTimestamp = currentTimestamp;

        // Hide cursor when mouse stops moving
        setTimeout(() => {
            if (!isMouseMoving) {
                if (cursor.classList.contains('active')) {
                    cursor.classList.remove('active');
                }
            }
        }, 100);
    });

    // Optimized cursor follow animation
    function animateCursor() {
        const targetX = mouseX;
        const targetY = mouseY;

        // Calculate smooth following with easing
        const easing = 0.15; // Smoother easing
        currentX += (targetX - currentX) * easing;
        currentY += (targetY - currentY) * easing;

        cursor.style.left = currentX + 'px';
        cursor.style.top = currentY + 'px';

        // Continue animation if still moving
        const remainingX = Math.abs(targetX - currentX);
        const remainingY = Math.abs(targetY - currentY);

        if (remainingX > 0.5 || remainingY > 0.5) {
            requestAnimationFrame(animateCursor);
        }
    }

    // Start animation loop
    animateCursor();

    // Add particle effects on click
    document.addEventListener('click', (e) => {
        createParticleExplosion(e.clientX, e.clientY);
    });

    // Hide default cursor
    document.addEventListener('mouseenter', () => {
        cursor.style.display = 'block';
        document.body.style.cursor = 'none';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
    });
}

// Particle explosion effect for clicks
function createParticleExplosion(x, y) {
    const particleCount = 8;
    const colors = ['#4a90e2', '#50c878', '#f39c12', '#ff6b6b'];

    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'cursor-particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.background = colors[i % colors.length];

            const angle = (i / particleCount) * Math.PI * 2;
            const velocity = 2 + Math.random() * 2;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            document.body.appendChild(particle);

            let opacity = 1;
            let particleX = x;
            let particleY = y;

            function animateParticle() {
                opacity -= 0.02;
                particleX += vx;
                particleY += vy;
                particleY += 0.3; // gravity effect

                particle.style.left = particleX + 'px';
                particle.style.top = particleY + 'px';
                particle.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }
            }

            animateParticle();
        }, i * 30);
    }
}

// Scroll animations with staggered reveal
function initializeScrollAnimations() {
    // Elements to animate
    const singleElements = document.querySelectorAll('.hero-text, .hero-visual, .section-title, .contact-content');
    const staggeredGroups = [
        document.querySelectorAll('.about-card'),
        document.querySelectorAll('.timeline-item'),
        document.querySelectorAll('.project-card'),
        document.querySelectorAll('.skill-category')
    ];

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Prepare single elements
    singleElements.forEach(el => {
        el.classList.add('reveal-item');
        observer.observe(el);
    });

    // Prepare staggered groups
    staggeredGroups.forEach(group => {
        group.forEach((el, index) => {
            el.classList.add('reveal-item');
            el.setAttribute('data-delay', index % 6); // Cycle through delays 0-5
            observer.observe(el);
        });
    });
}

// Contact form handling
function initializeContactForm() {
    const form = document.querySelector('.contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Validate form
            if (!name || !email || !message) {
                showNotification('Harap isi semua field', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Masukkan alamat email yang valid', 'error');
                return;
            }

            // Simulate form submission
            showNotification('Mengirim pesan...', 'info');

            setTimeout(() => {
                showNotification('Pesan terkirim dengan berhasil!', 'success');
                form.reset();
            }, 2000);
        });
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '10px',
        color: '#ffffff',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        border: '2px solid',
        backdropFilter: 'blur(10px)'
    });

    // Set color based on type
    const colors = {
        success: { bg: 'rgba(0, 255, 0, 0.1)', border: '#00ff00' },
        error: { bg: 'rgba(255, 0, 0, 0.1)', border: '#ff0000' },
        info: { bg: 'rgba(0, 255, 255, 0.1)', border: '#00ffff' }
    };

    const color = colors[type] || colors.info;
    notification.style.background = color.bg;
    notification.style.borderColor = color.border;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Intersection Observer for additional effects
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe section titles and other elements
    const elementsToObserve = document.querySelectorAll('.section-title, .contact-content');
    elementsToObserve.forEach(element => {
        element.classList.add('fade-element');
        observer.observe(element);
    });
}

// Enhanced glitch effect
function initializeGlitchEffect() {
    const glitchElement = document.querySelector('.glitch');

    if (glitchElement) {
        setInterval(() => {
            if (Math.random() > 0.95) {
                glitchElement.style.animation = 'none';
                setTimeout(() => {
                    glitchElement.style.animation = '';
                }, 200);
            }
        }, 3000);

        // Add interactive glitch on hover
        glitchElement.addEventListener('mouseenter', () => {
            glitchElement.style.animation = 'glitch-1 0.3s infinite linear alternate-reverse';
        });

        glitchElement.addEventListener('mouseleave', () => {
            glitchElement.style.animation = '';
        });
    }
}

// Floating cube interaction
function initializeFloatingCube() {
    const cube = document.querySelector('.floating-cube');

    if (cube) {
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        function animateCube() {
            currentX += (mouseX - currentX) * 0.05;
            currentY += (mouseY - currentY) * 0.05;

            cube.style.transform = `rotateX(${currentY * 30}deg) rotateY(${currentX * 30}deg)`;

            requestAnimationFrame(animateCube);
        }

        animateCube();
    }
}

// Typing effect for hero subtitle
function initializeTypingEffect() {
    const subtitle = document.querySelector('.subtitle');

    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';

        let index = 0;
        function typeChar() {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeChar, 50 + Math.random() * 50);
            }
        }

        setTimeout(typeChar, 1000);
    }
}

// Skill animation on scroll
function initializeSkillAnimations() {
    const skillItems = document.querySelectorAll('.skill-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'slideInLeft 0.6s ease-out forwards';
                    entry.target.style.opacity = '1';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    skillItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
    });

    // Remove custom cursor completely from the start
}

// Custom animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .fade-element {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }

    .fade-element.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }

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
`;
document.head.appendChild(style);

// Performance optimization
let ticking = false;
function requestTick(callback) {
    if (!ticking) {
        requestAnimationFrame(callback);
        ticking = true;
        setTimeout(() => { ticking = false; }, 100);
    }
}

// Reduce motion for users who prefer it
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.animationName !== 'none' || style.transition !== 'none') {
            el.style.animation = 'none';
            el.style.transition = 'none';
        }
    });
}

// Console Easter egg
console.log('%c🚀 Welcome to Angga Maulana Yusup\'s Portfolio!', 'font-size: 20px; color: #00ffff; font-weight: bold;');
console.log('%cMade with passion, code, and a bit of magic ✨', 'font-size: 14px; color: #ff00ff;');

// Prevent text selection on certain interactive elements
document.querySelectorAll('.floating-cube, .float-element').forEach(element => {
    element.style.userSelect = 'none';
    element.style.webkitUserSelect = 'none';
    element.style.mozUserSelect = 'none';
    element.style.msUserSelect = 'none';
});