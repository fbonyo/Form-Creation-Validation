document.addEventListener('DOMContentLoaded', function() {
    // Form Selection
    const form = document.getElementById('registration-form');
    // Feedback Division Selection
    const feedbackDiv = document.getElementById('form-feedback');

    // Form Submission Event Listener
    form.addEventListener('submit', function(event) {
        // Prevent form from submitting to the server
        event.preventDefault();

        // 1. Input Retrieval and Trimming
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // 2. Initialize Validation Variables
        let isValid = true;
        const messages = [];

        // 3. Validation Logic

        // ❌ Checks for the validation of the username input: Must be at least 3 characters long
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        // ❌ Checks for the validation of the email input: Must include both '@' and '.'
        if (!email.includes('@') || !email.includes('.')) {
            isValid = false;
            messages.push("Please enter a valid email address (must contain '@' and '.').");
        }

        // ❌ Checks for the validation of the password input: Must be at least 8 characters long
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at least 8 characters long.");
        }

        // 4. Feedback Display Logic

        // Make feedbackDiv visible by setting its style.display to "block"
        feedbackDiv.style.display = "block";

        if (isValid) {
            // ✅ If isValid remains true:
            // Set the textContent to "Registration successful!"
            feedbackDiv.textContent = "Registration successful!";
            // Set its style.color to "#28a745" (Success color)
            feedbackDiv.style.color = "#28a745";
            // Set background to a lighter success color for visibility (optional but good practice)
            feedbackDiv.style.backgroundColor = "#e0ffe0"; 

        } else {
            // ✅ If isValid is false:
            // Join messages with <br> to form a single string, and assign this to the innerHTML of feedbackDiv.
            feedbackDiv.innerHTML = messages.join('<br>');
            // Set feedbackDiv.style.color to "#dc3545" (Error color)
            feedbackDiv.style.color = "#dc3545";
            // Reset background to the default error background (or the original CSS one)
            feedbackDiv.style.backgroundColor = "#ffbaba";
        }
    });
});