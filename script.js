document.addEventListener('DOMContentLoaded', () => {

    // --- Preloader ---
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1500); // Adjust duration as needed
    }

    // --- Scroll Progress Bar ---
    const progressBar = document.querySelector('.scroll-progress-bar');
    const header = document.getElementById('header');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateScrollProgress = () => {
        const scrollY = window.scrollY || window.pageYOffset;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollY / height) * 100;
        if (progressBar) {
            progressBar.style.width = `${scrolled}%`;
        }

        // Sticky Header & Active Nav Link
        if (header) {
            if (scrollY > 50) { // Adjust scroll threshold as needed
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Scroll To Top Button visibility
        if (scrollTopBtn) {
            if (scrollY > 300) { // Show after scrolling down 300px
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        }
    };

    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress(); // Initial check

    // --- Mobile Navigation ---
    if (mobileNavToggle && navbar) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        // Close nav when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbar.classList.contains('active')) {
                    mobileNavToggle.classList.remove('active');
                    navbar.classList.remove('active');
                }
            });
        });
    }

    // --- Scroll To Top Button Functionality ---
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // --- Testimonial Carousel (Simplified) ---
    // This implementation uses CSS for basic scrolling. For a full carousel with navigation, JS would be needed.
    // For GitHub Pages simplicity and pure JS, we'll use a basic approach.
    // A more robust solution would involve libraries or more complex JS.

    // --- Gallery Interaction (Simplified) ---
    // For now, just enabling CSS hover effects. For modal/lightbox, more JS is required.

    // --- Animated Statistics Counter (Placeholder) ---
    const counters = document.querySelectorAll('.stat-counter');
    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, '');
                const increment = target / 100; // Adjust for speed

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment).toLocaleString();
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCount();
        });
    };

    // --- Animations on Scroll ---
    const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-slide-in-left, .animate-slide-in-right, .animate-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                // Optionally remove class to re-animate on scroll back up, or keep for performance
                // entry.target.classList.remove('is-visible');
            }
        });
    }, {
        rootMargin: '0px 0px -100px 0px', // Trigger when element is 100px from bottom
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- Appointment Form Validation ---
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission

            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const emailInput = document.getElementById('email');
            const serviceInput = document.getElementById('service');
            const dateInput = document.getElementById('date');
            const timeInput = document.getElementById('time');
            const messageInput = document.getElementById('message');

            const inputs = [nameInput, phoneInput, emailInput, serviceInput, dateInput, timeInput];
            let isValid = true;

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(span => span.textContent = '');
            inputs.forEach(input => input.classList.remove('invalid'));

            // Name validation
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required.');
                isValid = false;
            }

            // Phone validation
            const phoneRegex = /^\+?[1-9]\d{1,14}$/; // Simple international format, adjust if specific format needed
            if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
                showError(phoneInput, 'Enter a valid phone number.');
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Enter a valid email address.');
                isValid = false;
            }

            // Service validation
            if (serviceInput.value === '' || serviceInput.selectedIndex === 0) {
                showError(serviceInput, 'Please select a service.');
                isValid = false;
            }

            // Date validation
            if (!dateInput.value) {
                showError(dateInput, 'Please select a date.');
                isValid = false;
            } else {
                // Optional: Check if date is in the past or too far in future
                const today = new Date();
                const selectedDate = new Date(dateInput.value);
                // Normalize dates to midnight to compare only dates
                today.setHours(0, 0, 0, 0);
                selectedDate.setHours(0, 0, 0, 0);

                if (selectedDate < today) {
                    showError(dateInput, 'Date cannot be in the past.');
                    isValid = false;
                }
                // You might want to add a limit for future dates too, e.g., within 6 months
                // const maxDate = new Date(today.setMonth(today.getMonth() + 6));
                // if (selectedDate > maxDate) {
                //     showError(dateInput, 'Please select a date within the next 6 months.');
                //     isValid = false;
                // }
            }

            // Time validation
            if (!timeInput.value) {
                showError(timeInput, 'Please select a time.');
                isValid = false;
            } else {
                // Basic check for valid time format (e.g., 09:00 to 20:00 based on clinic hours)
                const [hours, minutes] = timeInput.value.split(':').map(Number);
                // Clinic hours are 9 AM to 8 PM (20:00)
                if (hours < 9 || hours >= 20 || (hours === 20 && minutes > 0)) {
                     showError(timeInput, 'Please select a time between 9:00 AM and 8:00 PM.');
                     isValid = false;
                }
            }

            // Message validation (optional, if required)
            // if (!messageInput.value.trim()) {
            //     showError(messageInput, 'Message is required.');
            //     isValid = false;
            // }

            if (isValid) {
                // Simulate form submission success
                alert('Thank you for your appointment request! We will contact you shortly.');
                appointmentForm.reset(); // Reset form
            }
        });
    }

    function showError(inputElement, message) {
        const formGroup = inputElement.closest('.form-group');
        const errorMessageSpan = formGroup.querySelector('.error-message');
        if (errorMessageSpan) {
            errorMessageSpan.textContent = message;
        }
        inputElement.classList.add('invalid');
    }


    // --- Initial Call to run counters if they are in view on load ---
    // This part is tricky without an IntersectionObserver setup for them specifically.
    // For simplicity, if counters are already visible on page load, they might get triggered.
    // A more robust solution would involve adding them to the observer.
    if (counters.length > 0 && window.scrollY < 300) { // Only if not scrolled far down initially
        runCounters();
    }


    // --- Handle Animations on Visible Elements ---
    // This is handled by the IntersectionObserver setup for animatedElements.
    // Adding a small delay to initial fade-ins might be nice.
    // animatedElements.forEach(el => {
    //     if (el.classList.contains('animate-fade-in') && !el.classList.contains('is-visible')) {
    //         // If it hasn't been observed yet and is in view on load, add 'is-visible' immediately
    //         const rect = el.getBoundingClientRect();
    //         if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
    //             el.classList.add('is-visible');
    //         }
    //     }
    // });

}); // End DOMContentLoaded
