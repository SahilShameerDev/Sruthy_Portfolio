// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initializeTypewriter();
    initializeScrollAnimations();
    initializeNavbarEffects();
    initializeParallaxEffects();
    initializeFormSubmission();
    observeContactSection();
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

function observeContactSection() {
    const contact = document.querySelector('.contact-section');
    if (!contact) return;
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                contact.classList.add('in-view');
                io.disconnect();
            }
        });
    }, { threshold: 0.25 });
    io.observe(contact);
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

// Enhanced form submission (updated for EmailJS)
function initializeFormSubmission() {
    const form = document.querySelector('.contact-form');
    const status = document.getElementById('form-status');

    // EmailJS config (user must add their own public key & service/template IDs)
    const EMAILJS_PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';
    const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
    const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

    // Abort if placeholders still present (avoid runtime errors)
    if (!form) return;

    if (!window.emailjs) {
        // Dynamically load EmailJS SDK once
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
        script.onload = () => {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        };
        document.head.appendChild(script);
    } else {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        status.textContent = '';
        status.className = '';

        // Basic validation
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            status.textContent = 'Please fill out all fields.';
            status.classList.add('error');
            return;
        }

        button.textContent = 'Sending...';
        button.disabled = true;

        const templateParams = {
            from_name: name,
            reply_to: email,
            message: message,
            to_email: 'sruthyravi1123@gmail.com'
        };

        // If EmailJS IDs are not configured, fallback to mailto link
        if (EMAILJS_PUBLIC_KEY.startsWith('YOUR_')) {
            const mailto = `mailto:sruthyravi1123@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nSender Email: ' + email)}`;
            window.location.href = mailto;
            status.textContent = 'Opening your mail client...';
            status.classList.add('success');
            button.textContent = originalText;
            button.disabled = false;
            form.reset();
            return;
        }

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(() => {
                status.textContent = 'Message sent successfully!';
                status.classList.add('success');
                button.textContent = 'Sent!';
                form.reset();
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 2000);
            })
            .catch((err) => {
                console.error(err);
                status.textContent = 'Failed to send. Please try again later.';
                status.classList.add('error');
                button.textContent = originalText;
                button.disabled = false;
            });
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
