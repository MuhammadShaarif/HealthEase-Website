// ========== THEME TOGGLE ==========
// Get theme toggle elements
const sunIcon = document.getElementById('sun');
const moonIcon = document.getElementById('moon');

// Check if elements exist (theme toggle is present)
if (sunIcon && moonIcon) {
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }

    // Toggle to dark mode when moon icon is clicked
    moonIcon.addEventListener('click', () => {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    });

    // Toggle to light mode when sun icon is clicked
    sunIcon.addEventListener('click', () => {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    });
}


// ========== MOBILE MENU TOGGLE ==========
const navUl = document.querySelector(".nav-ul");
const hamburgerOpen = document.getElementById("hamgburger-open");
const hamburgerClose = document.getElementById("hamburger-close");

// Toggle menu open
hamburgerOpen.addEventListener("click", () => {
    navUl.classList.add("active");
    hamburgerOpen.style.display = "none";
    hamburgerClose.style.display = "block";
});

// Toggle menu close
hamburgerClose.addEventListener("click", () => {
    navUl.classList.remove("active");
    hamburgerOpen.style.display = "block";
    hamburgerClose.style.display = "none";
});

// Close menu when clicking on a navigation link (mobile only)
const navLinks = document.querySelectorAll(".nav-ul li a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        // Check if we're on mobile (hamburger is visible)
        if (window.getComputedStyle(hamburgerOpen).display !== "none" ||
            window.getComputedStyle(hamburgerClose).display !== "none") {
            navUl.classList.remove("active");
            hamburgerOpen.style.display = "block";
            hamburgerClose.style.display = "none";
        }
    });
});

const sun = document.querySelector("#sun")
const moon = document.querySelector("#moon")

moon.addEventListener("click", () => {
    document.body.classList.add("dark-mode")
    moon.style.display = "none"
    sun.style.display = "block"
})
sun.addEventListener("click", () => {
    document.body.classList.remove("dark-mode")
    sun.style.display = "none"
    moon.style.display = "block"
})


// Handle window resize - close mobile menu if switching to desktop view
window.addEventListener("resize", () => {
    if (window.innerWidth > 985) {
        navUl.classList.remove("active");
        hamburgerOpen.style.display = "none";
        hamburgerClose.style.display = "none";
    }
});


// ========== DOCTORS PAGE FILTER ==========
// Get all filter buttons and doctor cards
const filterButtons = document.querySelectorAll('.filter-btn');
const doctorCards = document.querySelectorAll('.doctor-card');

// Only run if on doctors page
if (filterButtons.length > 0) {
    // Add click event to each filter button
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Get the department to filter
            const department = button.getAttribute('data-department');

            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            // Filter doctor cards
            doctorCards.forEach(card => {
                const cardDepartment = card.getAttribute('data-department');

                // Show all cards if "all" is selected
                if (department === 'all') {
                    card.classList.remove('hidden');
                }
                // Show only matching cards
                else if (cardDepartment === department) {
                    card.classList.remove('hidden');
                }
                // Hide non-matching cards
                else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}


// ========== APPOINTMENT BOOKING ==========
// Get form and confirmation elements
const bookingForm = document.getElementById('bookingForm');
const bookingFormWrapper = document.getElementById('bookingFormWrapper');
const confirmationWrapper = document.getElementById('confirmationWrapper');
const newAppointmentBtn = document.getElementById('newAppointmentBtn');

// Only run if on appointment page
if (bookingForm) {
    // Handle form submission
    bookingForm.addEventListener('submit', (e) => {
        // Prevent default form submission
        e.preventDefault();

        // Get form data
        const doctor = document.getElementById('doctor').value;
        const patientName = document.getElementById('patientName').value;
        const patientEmail = document.getElementById('patientEmail').value;
        const patientPhone = document.getElementById('patientPhone').value;
        const appointmentDate = document.getElementById('appointmentDate').value;
        const timeSlot = document.querySelector('input[name="timeSlot"]:checked').value;

        // Format date for display
        const dateObj = new Date(appointmentDate);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Display confirmation data
        document.getElementById('confirmDoctor').textContent = doctor;
        document.getElementById('confirmName').textContent = patientName;
        document.getElementById('confirmEmail').textContent = patientEmail;
        document.getElementById('confirmPhone').textContent = patientPhone;
        document.getElementById('confirmDate').textContent = formattedDate;
        document.getElementById('confirmTime').textContent = timeSlot;

        // Hide form and show confirmation
        bookingFormWrapper.style.display = 'none';
        confirmationWrapper.style.display = 'block';

        // Scroll to top of confirmation
        confirmationWrapper.scrollIntoView({ behavior: 'smooth' });
    });

    // Handle "Book Another Appointment" button
    newAppointmentBtn.addEventListener('click', () => {
        // Reset form
        bookingForm.reset();

        // Hide confirmation and show form
        confirmationWrapper.style.display = 'none';
        bookingFormWrapper.style.display = 'block';

        // Scroll to top of form
        bookingFormWrapper.scrollIntoView({ behavior: 'smooth' });
    });
}


// ========== STATS COUNTER ANIMATION ==========
// Get all counter elements
const counters = document.querySelectorAll('.counter');

// Only run if counters exist (on about page)
if (counters.length > 0) {
    // Function to animate a single counter
    function animateCounter(counter) {
        // Get the target number from data attribute
        const target = parseInt(counter.getAttribute('data-target'));

        // Start from 0
        let current = 0;

        // Calculate how much to increase each time
        const increment = target / 100; // Will take 100 steps

        // Update the counter every 20 milliseconds
        const updateCounter = setInterval(() => {
            // Increase current value
            current += increment;

            // If we reached or passed the target
            if (current >= target) {
                // Set to exact target value
                current = target;

                // Stop the interval
                clearInterval(updateCounter);
            }

            // Update the display
            // Round the number and add "+" sign
            const displayValue = Math.floor(current);

            // Add comma for thousands (10,000)
            if (displayValue >= 1000) {
                counter.textContent = displayValue.toLocaleString() + '+';
            } else {
                counter.textContent = displayValue + '+';
            }
        }, 40);
    }

    // Start all counters when page loads
    counters.forEach(counter => {
        animateCounter(counter);
    });
}