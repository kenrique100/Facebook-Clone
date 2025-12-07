// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize birthday dropdowns
    initBirthdayDropdowns();

    // Login form validation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }

    // Signup form validation
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', validateSignupForm);
    }

    // Add input event listeners for real-time validation
    addInputValidationListeners();
});

// Initialize birthday dropdowns
function initBirthdayDropdowns() {
    // Populate days (1-31)
    const daySelect = document.getElementById('birthDay');
    if (daySelect) {
        for (let i = 1; i <= 31; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            daySelect.appendChild(option);
        }
    }

    // Populate years (1905-current year)
    const yearSelect = document.getElementById('birthYear');
    if (yearSelect) {
        const currentYear = new Date().getFullYear();
        for (let i = currentYear; i >= 1905; i--) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            yearSelect.appendChild(option);
        }
    }
}

// Add input validation listeners
function addInputValidationListeners() {
    // Signup form validation listeners
    const firstName = document.getElementById('firstName');
    if (firstName) {
        firstName.addEventListener('blur', validateFirstName);
    }

    const surname = document.getElementById('surname');
    if (surname) {
        surname.addEventListener('blur', validateSurname);
    }

    const mobileEmail = document.getElementById('mobileEmail');
    if (mobileEmail) {
        mobileEmail.addEventListener('blur', validateMobileEmail);
    }

    const reEmail = document.getElementById('reEmail');
    if (reEmail) {
        reEmail.addEventListener('blur', validateReEmail);
    }

    const newPassword = document.getElementById('newPassword');
    if (newPassword) {
        newPassword.addEventListener('blur', validateNewPassword);
    }
}

// Show error function
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        return false;
    }
    return true;
}

// Hide error function
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.style.display = 'none';
        return true;
    }
    return false;
}

// Validate first name
function validateFirstName() {
    const firstName = document.getElementById('firstName').value.trim();
    if (!firstName) {
        return showError('firstNameError', 'First name is required');
    } else if (firstName.length < 2) {
        return showError('firstNameError', 'First name must be at least 2 characters');
    } else if (!/^[a-zA-Z\s-]+$/.test(firstName)) {
        return showError('firstNameError', 'First name can only contain letters, spaces, and hyphens');
    } else {
        hideError('firstNameError');
        return true;
    }
}

// Validate surname
function validateSurname() {
    const surname = document.getElementById('surname').value.trim();
    if (!surname) {
        return showError('surnameError', 'Surname is required');
    } else if (surname.length < 2) {
        return showError('surnameError', 'Surname must be at least 2 characters');
    } else if (!/^[a-zA-Z\s-]+$/.test(surname)) {
        return showError('surnameError', 'Surname can only contain letters, spaces, and hyphens');
    } else {
        hideError('surnameError');
        return true;
    }
}

// Validate mobile/email
function validateMobileEmail() {
    const mobileEmail = document.getElementById('mobileEmail').value.trim();
    if (!mobileEmail) {
        return showError('mobileEmailError', 'Mobile number or email address is required');
    } else if (!isValidEmail(mobileEmail) && !isValidPhone(mobileEmail)) {
        return showError('mobileEmailError', 'Please enter a valid email address or mobile number');
    } else {
        hideError('mobileEmailError');
        return true;
    }
}

// Validate re-enter email
function validateReEmail() {
    const mobileEmail = document.getElementById('mobileEmail').value.trim();
    const reEmail = document.getElementById('reEmail').value.trim();

    if (!reEmail) {
        return showError('reEmailError', 'Please re-enter your email or mobile number');
    } else if (mobileEmail !== reEmail) {
        return showError('reEmailError', 'Email addresses or mobile numbers do not match');
    } else {
        hideError('reEmailError');
        return true;
    }
}

// Validate new password
function validateNewPassword() {
    const password = document.getElementById('newPassword').value;
    if (!password) {
        return showError('passwordError', 'Password is required');
    } else if (password.length < 6) {
        return showError('passwordError', 'Password must be at least 6 characters');
    } else {
        hideError('passwordError');
        return true;
    }
}

// Validate birthday
function validateBirthday() {
    const day = document.getElementById('birthDay').value;
    const month = document.getElementById('birthMonth').value;
    const year = document.getElementById('birthYear').value;

    if (!day || !month || !year) {
        return showError('birthdayError', 'Please select a valid birthday');
    }

    // Check if date is valid
    const birthDate = new Date(year, month - 1, day);
    const currentDate = new Date();

    if (birthDate > currentDate) {
        return showError('birthdayError', 'Birthday cannot be in the future');
    }

    // Calculate age
    const age = currentDate.getFullYear() - birthDate.getFullYear();
    const monthDiff = currentDate.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && currentDate.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age < 13) {
        return showError('birthdayError', 'You must be at least 13 years old to use Facebook');
    }

    hideError('birthdayError');
    return true;
}

// Validate gender
function validateGender() {
    const genderOptions = document.getElementsByName('gender');
    let genderSelected = false;

    for (const option of genderOptions) {
        if (option.checked) {
            genderSelected = true;
            break;
        }
    }

    if (!genderSelected) {
        return showError('genderError', 'Please select a gender');
    } else {
        hideError('genderError');
        return true;
    }
}

// Validate login form
function validateLoginForm(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');

    let isValid = true;

    if (!email || !email.value.trim()) {
        showError('emailError', 'Email or phone number is required');
        isValid = false;
    } else {
        hideError('emailError');
    }

    if (!password || !password.value) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else {
        hideError('passwordError');
    }

    if (isValid) {
        // In a real app, you would send this data to the server
        // For demo purposes, we'll simulate successful login

        // Store user data in localStorage for demo
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email.value.trim());

        // Show success message
        alert('Login successful! Redirecting to home page...');

        // Redirect to home page after 1 second
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    return false;
}

// Validate signup form
function validateSignupForm(e) {
    e.preventDefault();

    // Validate all fields
    const isFirstNameValid = validateFirstName();
    const isSurnameValid = validateSurname();
    const isMobileEmailValid = validateMobileEmail();
    const isReEmailValid = validateReEmail();
    const isPasswordValid = validateNewPassword();
    const isBirthdayValid = validateBirthday();
    const isGenderValid = validateGender();

    if (isFirstNameValid && isSurnameValid && isMobileEmailValid &&
        isReEmailValid && isPasswordValid && isBirthdayValid && isGenderValid) {

        // Collect form data
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            surname: document.getElementById('surname').value.trim(),
            email: document.getElementById('mobileEmail').value.trim(),
            password: document.getElementById('newPassword').value,
            birthDay: document.getElementById('birthDay').value,
            birthMonth: document.getElementById('birthMonth').value,
            birthYear: document.getElementById('birthYear').value,
            gender: document.querySelector('input[name="gender"]:checked').value
        };

        // In a real app, you would send this data to the server
        // For demo purposes, we'll store in localStorage
        localStorage.setItem('userData', JSON.stringify(formData));
        localStorage.setItem('userLoggedIn', 'true');

        // Show success message
        alert('Account created successfully! Redirecting to login page...');

        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }

    return false;
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to validate phone number (basic validation)
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}