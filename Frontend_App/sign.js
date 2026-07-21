document.addEventListener('DOMContentLoaded', function () {
    const signupForm = document.getElementById('signupForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsCheckbox = document.getElementById('terms');
    const signupAlert = document.getElementById('signupAlert');

    const API_BASE = 'http://localhost:5000';

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validateName() {
        if (nameInput.value.trim() === '') {
            nameInput.classList.remove('is-valid');
            nameInput.classList.add('is-invalid');
            return false;
        } else {
            nameInput.classList.remove('is-invalid');
            nameInput.classList.add('is-valid');
            return true;
        }
    }

    function validateEmail() {
        const emailVal = emailInput.value.trim();
        if (emailVal === '' || !isValidEmail(emailVal)) {
            emailInput.classList.remove('is-valid');
            emailInput.classList.add('is-invalid');
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            return true;
        }
    }

    function validatePassword() {
        if (passwordInput.value.length < 6) {
            passwordInput.classList.remove('is-valid');
            passwordInput.classList.add('is-invalid');
            return false;
        } else {
            passwordInput.classList.remove('is-invalid');
            passwordInput.classList.add('is-valid');
            return true;
        }
    }

    function validateConfirmPassword() {
        if (confirmPasswordInput.value === '' || confirmPasswordInput.value !== passwordInput.value) {
            confirmPasswordInput.classList.remove('is-valid');
            confirmPasswordInput.classList.add('is-invalid');
            return false;
        } else {
            confirmPasswordInput.classList.remove('is-invalid');
            confirmPasswordInput.classList.add('is-valid');
            return true;
        }
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    signupForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();

        if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
            signupAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
            signupAlert.innerHTML = `<strong>Error!</strong> Please check all fields and fill them out correctly.`;
            return;
        }

        if (termsCheckbox && !termsCheckbox.checked) {
            signupAlert.className = 'alert alert-warning alert-dismissible fade show mb-4';
            signupAlert.innerHTML = `<strong>Notice:</strong> Please agree to the Terms & Conditions before signing up.`;
            return;
        }

        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Create Account';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Creating account...
            `;
        }

        try {
            const response = await fetch(`${API_BASE}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    phone: phoneInput.value.trim(),
                    password: passwordInput.value
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                signupAlert.className = 'alert alert-success alert-dismissible fade show mb-4';
                signupAlert.innerHTML = `
                    <div class="d-flex align-items-center">
                        <strong class="me-2">Success!</strong> Account created successfully. Redirecting to login page...
                    </div>
                `;

                setTimeout(function () {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                signupAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
                signupAlert.innerHTML = `<strong>Error!</strong> ${data.message || 'Registration failed.'}`;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }
            }
        } catch (error) {
            console.error('Fetch error:', error);
            signupAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
            signupAlert.innerHTML = `<strong>Error!</strong> Could not connect to the backend server. Make sure server is running.`;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });
});
