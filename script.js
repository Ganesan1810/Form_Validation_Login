// Get form and input elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Get error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Get success message
const successMessage = document.getElementById('successMessage');

// Validation functions
function validateName() {
    const nameValue = nameInput.value.trim();
    
    if (nameValue === '') {
        showError(nameInput, nameError, 'Name is required');
        return false;
    } else if (nameValue.length < 3) {
        showError(nameInput, nameError, 'Name must be at least 3 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
        showError(nameInput, nameError, 'Name can only contain letters and spaces');
        return false;
    } else {
        showSuccess(nameInput, nameError);
        return true;
    }
}

function validateEmail() {
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(emailValue)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

function validatePassword() {
    const passwordValue = passwordInput.value;
    
    if (passwordValue === '') {
        showError(passwordInput, passwordError, 'Password is required');
        return false;
    } else if (passwordValue.length < 8) {
        showError(passwordInput, passwordError, 'Password must be at least 8 characters');
        return false;
    } else {
        showSuccess(passwordInput, passwordError);
        return true;
    }
}

function validateConfirmPassword() {
    const passwordValue = passwordInput.value;
    const confirmPasswordValue = confirmPasswordInput.value;
    
    if (confirmPasswordValue === '') {
        showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
        return false;
    } else if (confirmPasswordValue !== passwordValue) {
        showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
        return false;
    } else {
        showSuccess(confirmPasswordInput, confirmPasswordError);
        return true;
    }
}

// Helper functions
function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
}

function showSuccess(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.textContent = '';
}

// Real-time validation on input
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
    validatePassword();
    // Also validate confirm password if it has been filled
    if (confirmPasswordInput.value !== '') {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    // Check if all validations passed
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // Show success message
        successMessage.classList.add('show');
        
        // Log form data (in production, you would send this to a server)
        console.log('Form submitted successfully!');
        console.log({
            name: nameInput.value,
            email: emailInput.value,
            password: passwordInput.value
        });
        
        // Reset form after 2 seconds
        setTimeout(() => {
            form.reset();
            successMessage.classList.remove('show');
            
            // Remove success classes
            document.querySelectorAll('input').forEach(input => {
                input.classList.remove('success', 'error');
            });
        }, 2000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});
