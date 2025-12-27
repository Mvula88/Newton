/**
 * Newton Driving School & Amusement Hall
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initCounters();
    initFAQAccordion();
    initCategoryTabs();
    initContactForm();
    initBackToTop();
    initOpenStatus();
    initCountdownTimer();
    initPriceCalculator();
    initBookingForms();
});

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // Header scroll effect
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

/**
 * Scroll Animation Effects
 */
function initScrollEffects() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Animated Number Counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    if (counters.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

/**
 * FAQ Accordion
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });
}

/**
 * Service Category Tabs (Services Page)
 */
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    const serviceCards = document.querySelectorAll('.service-detailed-card');

    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');

            // Filter cards
            serviceCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/**
 * Contact Form Handler
 */
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Simple validation
        if (!data.firstName || !data.lastName || !data.phone || !data.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Create WhatsApp message
            const message = `Hello Newton Driving School!%0A%0A` +
                `*New Enquiry*%0A` +
                `Name: ${data.firstName} ${data.lastName}%0A` +
                `Phone: ${data.phone}%0A` +
                `Email: ${data.email || 'Not provided'}%0A` +
                `Service: ${data.service || 'General Enquiry'}%0A%0A` +
                `Message: ${data.message}`;

            // Open WhatsApp with the message
            window.open(`https://wa.me/264814588250?text=${message}`, '_blank');

            // Reset form
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            showNotification('Message prepared! You will be redirected to WhatsApp to send your enquiry.', 'success');
        }, 1500);
    });
}

/**
 * Show Notification
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;

    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Close button handler
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    `;

    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    if (!backToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.getElementById('header')?.offsetHeight || 80;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Image Lazy Loading with Fade-in Effect
 */
document.querySelectorAll('img[data-src]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const image = entry.target;
                image.src = image.dataset.src;
                image.onload = () => {
                    image.style.opacity = '1';
                };
                observer.unobserve(image);
            }
        });
    });

    observer.observe(img);
});

/**
 * Add hover effect to cards
 */
document.querySelectorAll('.service-card, .offer-card, .testimonial-card, .pricing-card, .package-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/**
 * Pricing Table Row Highlight
 */
document.querySelectorAll('.pricing-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'rgba(227, 25, 55, 0.05)';
    });

    row.addEventListener('mouseleave', function() {
        if (!this.classList.contains('highlight-row')) {
            this.style.backgroundColor = '';
        }
    });
});

/**
 * Phone number click tracking (for analytics if needed)
 */
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Phone call initiated:', link.getAttribute('href'));
        // Here you could add analytics tracking
    });
});

/**
 * WhatsApp link click tracking
 */
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('WhatsApp chat initiated');
        // Here you could add analytics tracking
    });
});

/**
 * Console Welcome Message
 */
console.log('%c Newton Driving School & Amusement Hall ',
    'background: linear-gradient(135deg, #E31937, #C41230); color: white; font-size: 16px; padding: 10px 20px; border-radius: 5px;');
console.log('%c Website crafted with care ',
    'color: #666; font-size: 12px;');

/**
 * Open/Closed Status
 */
function initOpenStatus() {
    const openStatus = document.getElementById('openStatus');
    if (!openStatus) return;

    function updateStatus() {
        const now = new Date();
        const day = now.getDay(); // 0 = Sunday, 6 = Saturday
        const hour = now.getHours();

        // Business hours: Mon-Sat 8:00 AM - 8:00 PM, Sun 10:00 AM - 6:00 PM
        let isOpen = false;

        if (day === 0) { // Sunday
            isOpen = hour >= 10 && hour < 18;
        } else if (day >= 1 && day <= 6) { // Mon-Sat
            isOpen = hour >= 8 && hour < 20;
        }

        const statusDot = openStatus.querySelector('.status-dot');
        const statusText = openStatus.querySelector('.status-text');

        if (isOpen) {
            openStatus.classList.remove('closed');
            statusText.textContent = 'Open Now';
        } else {
            openStatus.classList.add('closed');
            statusText.textContent = 'Closed';
        }
    }

    updateStatus();
    // Update every minute
    setInterval(updateStatus, 60000);
}

/**
 * Countdown Timer
 */
function initCountdownTimer() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl) return;

    // Set countdown to end of current week (Sunday 11:59 PM)
    function getEndOfWeek() {
        const now = new Date();
        const daysUntilSunday = 7 - now.getDay();
        const endOfWeek = new Date(now);
        endOfWeek.setDate(now.getDate() + daysUntilSunday);
        endOfWeek.setHours(23, 59, 59, 999);
        return endOfWeek;
    }

    let countdownDate = getEndOfWeek();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            // Reset to next week
            countdownDate = getEndOfWeek();
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/**
 * Price Calculator
 */
function initPriceCalculator() {
    // Driving School Calculator
    const drivingSlider = document.getElementById('drivingMinutes');
    const drivingTime = document.getElementById('drivingTime');
    const drivingPrice = document.getElementById('drivingPrice');
    const bookDrivingBtn = document.getElementById('bookDrivingBtn');

    if (drivingSlider) {
        drivingSlider.addEventListener('input', function() {
            const minutes = this.value;
            const price = minutes * 3;
            drivingTime.textContent = minutes;
            drivingPrice.textContent = price;
        });

        bookDrivingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const minutes = drivingSlider.value;
            const price = minutes * 3;
            const message = `Hello Newton Driving School!%0A%0AI would like to book a *Driving School Session*%0A%0ADuration: ${minutes} minutes%0AEstimated Cost: N$${price}%0A%0APlease confirm availability.`;
            window.open(`https://wa.me/264814588250?text=${message}`, '_blank');
        });
    }

    // Amusement Calculator
    const amusementSlider = document.getElementById('amusementMinutes');
    const amusementTime = document.getElementById('amusementTime');
    const amusementPrice = document.getElementById('amusementPrice');
    const bookAmusementBtn = document.getElementById('bookAmusementBtn');

    if (amusementSlider) {
        amusementSlider.addEventListener('input', function() {
            const minutes = this.value;
            const price = minutes * 2;
            amusementTime.textContent = minutes;
            amusementPrice.textContent = price;
        });

        bookAmusementBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const minutes = amusementSlider.value;
            const price = minutes * 2;
            const message = `Hello Newton Amusement Hall!%0A%0AI would like to book an *Amusement Session*%0A%0ADuration: ${minutes} minutes%0AEstimated Cost: N$${price}%0A%0APlease confirm availability.`;
            window.open(`https://wa.me/264814588250?text=${message}`, '_blank');
        });
    }
}

/**
 * Booking Forms - WhatsApp Integration
 */
function initBookingForms() {
    const whatsappNumber = '264814588250';

    // Driving Lesson Booking
    const submitDrivingBooking = document.getElementById('submitDrivingBooking');
    if (submitDrivingBooking) {
        submitDrivingBooking.addEventListener('click', function() {
            const name = document.getElementById('drivingName').value;
            const phone = document.getElementById('drivingPhone').value;
            const service = document.getElementById('drivingService').value;
            const date = document.getElementById('drivingDate').value;

            if (!name || !phone) {
                alert('Please fill in your name and phone number.');
                return;
            }

            const message = `Hello Newton Driving School!%0A%0A*NEW DRIVING LESSON BOOKING*%0A%0AName: ${name}%0APhone: ${phone}%0AService: ${service || 'Not specified'}%0APreferred Date: ${date || 'Not specified'}%0A%0APlease confirm my booking. Thank you!`;
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    }

    // Birthday Party Booking
    const submitPartyBooking = document.getElementById('submitPartyBooking');
    if (submitPartyBooking) {
        submitPartyBooking.addEventListener('click', function() {
            const parentName = document.getElementById('partyName').value;
            const phone = document.getElementById('partyPhone').value;
            const childName = document.getElementById('childName').value;
            const childAge = document.getElementById('childAge').value;
            const guestCount = document.getElementById('guestCount').value;
            const date = document.getElementById('partyDate').value;

            if (!parentName || !phone) {
                alert('Please fill in your name and phone number.');
                return;
            }

            const message = `Hello Newton Amusement Hall!%0A%0A*BIRTHDAY PARTY BOOKING*%0A%0AParent's Name: ${parentName}%0APhone: ${phone}%0AChild's Name: ${childName || 'Not specified'}%0AChild's Age: ${childAge || 'Not specified'}%0ANumber of Guests: ${guestCount || 'Not specified'}%0AParty Date: ${date || 'Not specified'}%0A%0APlease send me party package options. Thank you!`;
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    }

    // Amusement Booking
    const submitAmusementBooking = document.getElementById('submitAmusementBooking');
    if (submitAmusementBooking) {
        submitAmusementBooking.addEventListener('click', function() {
            const name = document.getElementById('amusementName').value;
            const phone = document.getElementById('amusementPhone').value;
            const service = document.getElementById('amusementService').value;
            const kidsCount = document.getElementById('kidsCount').value;

            if (!name || !phone) {
                alert('Please fill in your name and phone number.');
                return;
            }

            const message = `Hello Newton Amusement Hall!%0A%0A*AMUSEMENT BOOKING*%0A%0AName: ${name}%0APhone: ${phone}%0AActivity: ${service || 'Not specified'}%0ANumber of Kids: ${kidsCount || 'Not specified'}%0A%0APlease confirm availability. Thank you!`;
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    }
}
