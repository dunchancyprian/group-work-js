// Validate contact form before submission
function validateForm(event) {
    event.preventDefault(); // stop form from submitting

    let isValid = true;

    // Get inputs
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    // Get error display areas
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // ======================
    // NAME VALIDATION
    // ======================
    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    // ======================
    // EMAIL VALIDATION
    // ======================
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } 
    else if (!emailPattern.test(email.value)) {
        emailError.textContent = "Enter a valid email address";
        isValid = false;
    }

    // ======================
    // MESSAGE VALIDATION
    // ======================
    if (message.value.trim() === "") {
        messageError.textContent = "Message is required";
        isValid = false;
    }

    // ======================
    // SUCCESS ACTION
    // ======================
    if (isValid) {
        alert("Message sent successfully!");
        document.getElementById("contactForm").reset();
    }
}

// Attach event listener to form
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("contactForm")
        .addEventListener("submit", validateForm);
});