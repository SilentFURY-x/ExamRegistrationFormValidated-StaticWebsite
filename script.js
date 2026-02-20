document.getElementById('registrationForm').addEventListener('submit', function(event) {
    let isValid = true;

    // Reset errors
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');

    // Name Validation
    const name = document.getElementById('candidateName').value;
    if (name.length < 3) {
        showError('nameError');
        isValid = false;
    }

    // Email Validation
    const email = document.getElementById('email').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('emailError');
        isValid = false;
    }

    // Mobile Validation
    const mobile = document.getElementById('mobile').value;
    if (!/^\d{10}$/.test(mobile)) {
        showError('mobileError');
        isValid = false;
    }

    // Password Validation
    const pass = document.getElementById('password').value;
    if (pass.length < 8) {
        showError('passError');
        isValid = false;
    }

    // Prevent submission if invalid
    if (!isValid) {
        event.preventDefault();
    } else {
        alert("Registration Successful!");
    }
});

function showError(id) {
    document.getElementById(id).style.display = 'block';
}