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

// Enhanced form submission (updated for Google Sheets)
function initializeFormSubmission() {
    const form = document.querySelector('.contact-form');
    const status = document.getElementById('form-status');

    // Google Sheets Web App URL
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxr81PIiV2I_WryUfD0BlRN9YZAD4_mfUES0-rVEUOpvfUAizyU4oPEYLMte_7Wa6tV/exec';

    if (!form) return;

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

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            status.textContent = 'Please enter a valid email address.';
            status.classList.add('error');
            return;
        }

        button.textContent = 'Sending...';
        button.disabled = true;

        // Create form data for Google Sheets (matching your script's expected parameters)
        const formData = new URLSearchParams();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('message', message);
        formData.append('timestamp', new Date().toISOString()); // Add timestamp

        // Send to Google Sheets with improved error handling
        fetch(GOOGLE_SHEETS_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData,
            redirect: 'follow' // Follow redirects
        })
        .then(response => {
            console.log('Response status:', response.status);
            console.log('Response URL:', response.url);
            
            // If we get a redirect to googleusercontent.com, it might still work
            if (response.url.includes('googleusercontent.com') || response.status === 200) {
                return response.text(); // Try text first in case it's not JSON
            } else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        })
        .then(responseText => {
            console.log('Response text:', responseText);
            
            // Try to parse as JSON, fallback to treating as success
            let data;
            try {
                data = JSON.parse(responseText);
            } catch (e) {
                // If it's not JSON but we got a response, assume success
                if (responseText && responseText.length > 0) {
                    data = { result: 'success' };
                } else {
                    throw new Error('Empty response');
                }
            }
            
            if (data.result === 'success' || responseText.includes('success') || responseText.length > 10) {
                status.textContent = 'Message sent successfully! Thank you for reaching out.';
                status.classList.add('success');
                button.textContent = 'Sent!';
                form.reset();
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    status.textContent = '';
                    status.className = '';
                }, 3000);
            } else {
                throw new Error('Google Sheets returned an error');
            }
        })
        .catch((error) => {
            console.error('Error sending to Google Sheets:', error.message || error);
            
            // Show user-friendly error message and use fallback
            status.textContent = 'Sending via email backup...';
            status.classList.add('error');
            
            // Fallback: mailto link
            const mailto = `mailto:sruthyravi1123@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nSender Email: ' + email)}`;
            window.open(mailto, '_blank');
            
            setTimeout(() => {
                status.textContent = 'Email client opened. Please send your message there.';
                status.classList.remove('error');
                status.classList.add('success');
                button.textContent = 'Email Opened';
                form.reset();
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    status.textContent = '';
                    status.className = '';
                }, 3000);
            }, 1000);
        });
    });
}

// GSAP animations for About section
function initAboutAnimations() {
    if (!window.gsap || !document.querySelector('.about-section')) return;
    
    // Check if ScrollTrigger is available
    if (!window.ScrollTrigger) {
        console.warn('ScrollTrigger not available, skipping scroll animations');
        return;
    }
    
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 65%',
            once: true
        }
    });

    tl.to('.about-anim', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15
    });

    // Stats counter with better error handling
    const counters = document.querySelectorAll('[data-counter]');
    counters.forEach(span => {
        if (!span.getAttribute('data-counter')) return;
        
        const final = parseInt(span.getAttribute('data-counter'), 10);
        if (isNaN(final)) return;
        
        // Use basic animation without ScrollTrigger for counters to avoid conflicts
        gsap.fromTo(span, 
            { innerText: 0 }, 
            {
                innerText: final,
                duration: 2,
                ease: 'power1.out',
                snap: { innerText: 1 },
                delay: 0.5 // Simple delay instead of ScrollTrigger
            }
        );
    });

    // Floating ring animations (simplified)
    if (document.querySelector('.about-ring')) {
        gsap.to('.about-ring', { rotation: 360, repeat: -1, ease: 'none', duration: 80 });
    }
    if (document.querySelector('.orb1')) {
        gsap.to('.orb1', { y: -40, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    }
    if (document.querySelector('.orb2')) {
        gsap.to('.orb2', { y: 50, duration: 7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // delay to allow GSAP script load
    setTimeout(initAboutAnimations, 400);
});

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
