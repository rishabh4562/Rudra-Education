// login-signin.js - JavaScript for Rudra Education Homepage

document.addEventListener('DOMContentLoaded', function() {
    // Fade-in animation for hero section and teacher cards
    const heroSection = document.querySelector('.background-image');
    const teacherCards = document.querySelectorAll('.teacher-card');
    
    if (heroSection) {
        heroSection.style.opacity = '0';
        heroSection.style.transition = 'opacity 1s ease-in-out';
        setTimeout(() => heroSection.style.opacity = '1', 100);
    }
    
    teacherCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 500 + index * 200); // Staggered animation
    });

    // Login Form Handling
    const loginForm = document.querySelector('.login-card form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default link behavior
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // Basic validation
            if (!email || !password) {
                alert('Please fill in both email and password.');
                return;
            }
            if (!/\S+@\S+\.\S+/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // AJAX submission
            fetch('/api/login', { // Replace with your actual endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Login successful! Redirecting...');
                    window.location.href = './dashboard.html'; // Or your post-login page
                } else {
                    alert('Login failed: ' + (data.message || 'Invalid credentials.'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
        });
    }

    // Signup Modal Handling
    const signupModal = document.getElementById('signupModal');
    const signupForm = signupModal ? signupModal.querySelector('form') : null;
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;
            
            // Basic validation
            if (!name || !email || !password) {
                alert('Please fill in all fields.');
                return;
            }
            if (!/\S+@\S+\.\S+/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            if (password.length < 6) {
                alert('Password must be at least 6 characters long.');
                return;
            }
            
            // AJAX submission
            fetch('/api/signup', { // Replace with your actual endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Signup successful! You can now log in.');
                    // Close modal and reset form
                    const modal = bootstrap.Modal.getInstance(signupModal);
                    modal.hide();
                    signupForm.reset();
                } else {
                    alert('Signup failed: ' + (data.message || 'Please try again.'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
        });
    }

    // Search Form Handling (Basic - expands to full functionality if needed)
    const searchForm = document.querySelector('form[role="search"]');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchForm.querySelector('input[type="search"]').value.trim();
            if (query) {
                alert(`Searching for: ${query}`); // Placeholder - replace with actual search logic
                // Example: window.location.href = `/search?q=${encodeURIComponent(query)}`;
            } else {
                alert('Please enter a search term.');
            }
        });
    }

    // Optional: Smooth scrolling for anchor links (e.g., Contact Us)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
document.getElementById("logoutBtn").addEventListener("click", function() {

  // Remove token
  localStorage.removeItem("token");

  // Optional: remove other stored data
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("gradeLevel");
  localStorage.removeItem("userName");

  // Redirect to login page
  window.location.href = "./login-signinpage.html";
});