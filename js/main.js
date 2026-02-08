// ============================================
// PORTFOLIO WEBSITE - JAVASCRIPT
// ============================================

// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const sections = document.querySelectorAll('section[id]');

// ============================================
// MOBILE MENU TOGGLE
// ============================================
menuToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ============================================
// SMOOTH SCROLL & ACTIVE NAV LINK
// ============================================
document.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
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

// ============================================
// CONTACT FORM VALIDATION & SUBMISSION
// ============================================
if (contactForm) {
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });

        input.addEventListener('input', () => {
            // Clear error on input
            if (input.classList.contains('error')) {
                clearFieldError(input);
            }
        });
    });

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all fields
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            return;
        }

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span>';

        try {
            // For demo purposes, we'll simulate sending the email
            // In production, replace with your backend endpoint
            await simulateEmailSend(data);

            // Show success message
            showFormStatus('success', 'Message sent successfully! I\'ll get back to you soon.');
            contactForm.reset();

            // Log form data (in production, this would be sent to backend)
            console.log('Form Data:', data);
        } catch (error) {
            showFormStatus('error', 'Failed to send message. Please try again or contact me directly.');
            console.error('Error:', error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// ============================================
// FORM VALIDATION FUNCTIONS
// ============================================
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const errorElement = document.getElementById(fieldName + 'Error');

    let isValid = true;
    let errorMessage = '';

    if (fieldName === 'name') {
        if (!fieldValue) {
            isValid = false;
            errorMessage = 'Name is required';
        } else if (fieldValue.length < 3) {
            isValid = false;
            errorMessage = 'Name must be at least 3 characters';
        }
    }

    if (fieldName === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!fieldValue) {
            isValid = false;
            errorMessage = 'Email is required';
        } else if (!emailRegex.test(fieldValue)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    if (fieldName === 'phone' && fieldValue) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(fieldValue)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    if (fieldName === 'message') {
        if (!fieldValue) {
            isValid = false;
            errorMessage = 'Message is required';
        } else if (fieldValue.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters';
        }
    }

    if (isValid) {
        clearFieldError(field);
    } else {
        setFieldError(field, errorMessage, errorElement);
    }

    return isValid;
}

function setFieldError(field, message, errorElement) {
    field.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = document.getElementById(field.name + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function showFormStatus(type, message) {
    const statusElement = document.getElementById('formStatus');
    statusElement.className = `form-status ${type}`;
    statusElement.textContent = message;

    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            statusElement.className = 'form-status';
            statusElement.textContent = '';
        }, 5000);
    }
}

// ============================================
// EMAIL SIMULATION (Replace with actual backend call)
// ============================================
async function simulateEmailSend(data) {
    // Simulate network delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // You can add error handling here
            // For example: if (data.email.includes('error')) reject(new Error('Failed'));

            // In production, replace with actual API call:
            // fetch('/api/send-email', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // })
            // .then(res => res.json())
            // .then(data => resolve(data))
            // .catch(err => reject(err));

            resolve({ success: true });
        }, 1000);
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and items for fade-in animation
document.querySelectorAll(
    '.education-card, .experience-card, .skill-category, .highlight-item'
).forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ============================================
// PERFORMANCE OPTIMIZATION - Debounce Scroll
// ============================================
let scrollTimeout;
document.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Scroll event handling
    }, 100);
}, { passive: true });

// ============================================
// PAGE LOAD OPTIMIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Lazy load images if needed
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imgObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imgObserver.observe(img));
    }

    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll fallback for older browsers
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Print resume function
function printResume() {
    window.print();
}

// Copy contact info to clipboard
function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = element.textContent;
        element.textContent = 'Copied!';
        setTimeout(() => {
            element.textContent = originalText;
        }, 2000);
    });
}

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }

    // Navigate through links with Tab
    if (e.key === 'Tab') {
        const activeElement = document.activeElement;
        if (activeElement?.classList.contains('nav-link')) {
            activeElement.classList.add('active');
        }
    }
});

// Add skip to main content link functionality
const skipLink = document.querySelector('.skip-to-main');
if (skipLink) {
    skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('main').focus();
    });
}

// ============================================
// DARK MODE TOGGLE (Optional Feature)
// ============================================
function initDarkMode() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedMode = localStorage.getItem('darkMode');

    const isDarkMode = savedMode ? JSON.parse(savedMode) : prefersDark;

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }

    darkModeToggle?.addEventListener('click', () => {
        const isCurrentlyDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', JSON.stringify(isCurrentlyDark));
    });
}

// Initialize dark mode on load
// initDarkMode(); // Uncomment when dark mode CSS is added

// ============================================
// ANALYTICS (Optional - Google Analytics)
// ============================================
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Track navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('navigation', 'nav_click', link.textContent);
    });
});

// ============================================
// DEBUG MODE
// ============================================
const DEBUG = false;

function log(message, data) {
    if (DEBUG) {
        console.log(`[Portfolio] ${message}`, data || '');
    }
}

log('Portfolio website loaded successfully');
