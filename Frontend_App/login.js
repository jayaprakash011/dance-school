document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailFeedback = document.getElementById('emailFeedback');
    const passwordFeedback = document.getElementById('passwordFeedback');
    const loginAlert = document.getElementById('loginAlert');

    const API_BASE = 'http://localhost:5000';

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }



    function validateEmail() {
        const emailVal = emailInput.value.trim();
        if (emailVal === '') {
            emailInput.classList.remove('is-valid');
            emailInput.classList.add('is-invalid');
            emailFeedback.textContent = 'Email address is required.';
            return false;
        } else if (!isValidEmail(emailVal)) {
            emailInput.classList.remove('is-valid');
            emailInput.classList.add('is-invalid');
            emailFeedback.textContent = 'Please enter a valid email address (e.g., name@example.com).';
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            return true;
        }
    }

    function validatePassword() {
        const passwordVal = passwordInput.value;
        if (passwordVal === '') {
            passwordInput.classList.remove('is-valid');
            passwordInput.classList.add('is-invalid');
            passwordFeedback.textContent = 'Password is required.';
            return false;
        } else if (passwordVal.length < 6) {
            passwordInput.classList.remove('is-valid');
            passwordInput.classList.add('is-invalid');
            passwordFeedback.textContent = 'Password must be at least 6 characters long.';
            return false;
        } else {
            passwordInput.classList.remove('is-invalid');
            passwordInput.classList.add('is-valid');
            return true; 
        }
    }

    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);

    let selectedRole = 'User';
    const roleUserBtn = document.getElementById('roleUserBtn');
    const roleAdminBtn = document.getElementById('roleAdminBtn');
    const roleHelpText = document.getElementById('roleHelpText');

    if (roleUserBtn && roleAdminBtn) {
        roleUserBtn.addEventListener('click', function () {
            selectedRole = 'User';
            roleUserBtn.className = 'btn rounded-pill fw-bold py-2 btn-primary text-white';
            roleAdminBtn.className = 'btn rounded-pill fw-bold py-2 btn-light text-muted';
            if (roleHelpText) roleHelpText.textContent = '👤 Default User: user@djdclub.com / user123';
        });

        roleAdminBtn.addEventListener('click', function () {
            selectedRole = 'Admin';
            roleAdminBtn.className = 'btn rounded-pill fw-bold py-2 btn-danger text-white';
            roleUserBtn.className = 'btn rounded-pill fw-bold py-2 btn-light text-muted';
            if (roleHelpText) roleHelpText.textContent = '🔑 Default Admin: admin@djdclub.com / admin123';
        });
    }

    loginForm.addEventListener('submit', async function (event) {
        event.preventDefault(); // Stop normal form submit

        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        if (!isEmailValid || !isPasswordValid) {
            loginAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
            loginAlert.innerHTML = `<strong>Error!</strong> Please correct the errors in the form below.`;
            return;
        }

        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Login';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Authenticating...
            `;
        }

        try {
            const response = await fetch(`${API_BASE}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: emailInput.value.trim(),
                    password: passwordInput.value,
                    role: selectedRole
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                loginAlert.className = 'alert alert-success alert-dismissible fade show mb-4';
                loginAlert.innerHTML = `
                    <div class="d-flex align-items-center">
                        <strong class="me-2">Success!</strong> ${data.message} Redirecting to DJD Club...
                    </div>
                `;
                
                // Save user info & token to LocalStorage
                if (data.user && data.token) {
                    const userData = { ...data.user, token: data.token };
                    localStorage.setItem('djd_token', data.token);
                    localStorage.setItem('djd_user', JSON.stringify(userData));
                }

                setTimeout(function () {
                    window.location.href = 'index.html';
                }, 1200);
            } else {
                loginAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
                loginAlert.innerHTML = `<strong>Error!</strong> ${data.message || 'Login failed.'}`;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }
            }
        } catch (error) {
            console.error('Fetch error:', error);
            loginAlert.className = 'alert alert-danger alert-dismissible fade show mb-4';
            loginAlert.innerHTML = `<strong>Error!</strong> Could not connect to the backend server. Make sure server is running on http://localhost:5000.`;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });

});
