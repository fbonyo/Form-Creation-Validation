document.addEventListener('DOMContentLoaded', function() {
    // Form Selection
    const form = document.getElementById('registration-form');
    // Feedback Division Selection
    const feedbackDiv = document.getElementById('form-feedback');

    // Form Submission Event Listener
    form.addEventListener('submit', function(event) {
        // Prevent form from submitting to the server
        event.preventDefault();

        // Retrieve User Inputs and Trimming
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Initialize Validation Variables
        let isValid = true;
        const messages = [];

        // ----------------
        // Validation Logic
        // ----------------

        // Username Validation: Must be at least 3 characters long
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        // Email Validation: Must include both '@' and '.'
        if (!email.includes('@') || !email.includes('.')) {
            isValid = false;
            messages.push("Please enter a valid email address (must contain '@' and '.').");
        }

        // Password Validation: Must be at least 8 characters long
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at least 8 characters long.");
        }

        // --------------------
        // Displaying Feedback
        // --------------------

        // Make feedbackDiv visible
        feedbackDiv.style.display = "block";

        if (isValid) {
            // Success message
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.backgroundColor = "#d4edda"; // Light green background
            feedbackDiv.style.color = "#155724"; // Dark green text color
        } else {
            // Error messages
            // Join messages with <br> for line breaks
            feedbackDiv.innerHTML = messages.join('<br>');
            feedbackDiv.style.backgroundColor = "#f8d7da"; // Light red background
            feedbackDiv.style.color = "#721c24"; // Dark red text color
        }
    });
});