// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initializeTypewriter();
    initializeScrollAnimations();
    initializeNavbarEffects();
    initializeParallaxEffects();
    initializeFormSubmission();
});

// Enhanced typewriter effect
function initializeTypewriter() {
    const text = "UI/UX Designer and Frontend Developer";
    const target = document.getElementById("animated-text");
    let index = 0;

    function typeLetter() {
        if (index < text.length) {
            target.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeLetter, 100); // Slightly slower for better readability
        } else {
            // Add a pause before restarting
            setTimeout(() => {
                target.innerHTML = '';
                index = 0;
                setTimeout(typeLetter, 1000);
            }, 3000);
        }
    }

    typeLetter();
}

// Scroll animations for elements
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-box, .project-card, .about-content, .contact-form');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Navbar scroll effects
function initializeNavbarEffects() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(21, 25, 37, 0.98)';
            header.style.backdropFilter = 'blur(25px)';
            header.style.borderBottom = '1px solid rgba(1, 238, 255, 0.2)';
        } else {
            header.style.background = 'rgba(21, 25, 37, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.borderBottom = '1px solid rgba(1, 238, 255, 0.1)';
        }
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Parallax effects for background elements
function initializeParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax for blur circles
        const blurCircles = document.querySelectorAll('.blur-circle');
        blurCircles.forEach(circle => {
            circle.style.transform = `translate(-50%, -50%) translateY(${rate}px)`;
        });
    });
}

// Enhanced form submission
function initializeFormSubmission() {
    const form = document.querySelector('.contact-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        
        // Animate button
        button.textContent = 'Sending...';
        button.style.background = 'linear-gradient(45deg, #00ccdd, #01eeff)';
        button.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            button.textContent = 'Message Sent!';
            button.style.background = 'linear-gradient(45deg, #00ff88, #00dd77)';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = 'linear-gradient(45deg, #01eeff, #00ccdd)';
                button.disabled = false;
                form.reset();
            }, 2000);
        }, 1500);
    });
}

// Modal functions
function openModal(id) {
    const modal = document.getElementById(id);
    modal.style.display = 'flex';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Animate modal content
    setTimeout(() => {
        const content = modal.querySelector('.modal-content');
        content.style.transform = 'scale(1)';
    }, 10);
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    
    setTimeout(() => {
        modal.style.display = 'none';
    }, 400);
}

// Popup functions
function togglePopup() {
    const popup = document.getElementById("about-popup");
    popup.classList.toggle("active");
    
    if (popup.classList.contains("active")) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            const modalId = modal.getAttribute('id');
            closeModal(modalId);
        }
    });
    
    // Close popup when clicking outside
    const popup = document.getElementById("about-popup");
    if (event.target === popup) {
        togglePopup();
    }
});

// Smooth scroll for navigation links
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

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add some CSS classes for enhanced animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.8s ease-out forwards;
    }
    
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
    
    nav a.active {
        color: #01eeff !important;
        background: rgba(1, 238, 255, 0.15) !important;
    }
    
    nav a.active::before {
        width: 80% !important;
    }
    
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded) * {
        animation-play-state: paused !important;
    }
    
    .service-box,
    .project-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    
    .service-box.animate-in,
    .project-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(style);
