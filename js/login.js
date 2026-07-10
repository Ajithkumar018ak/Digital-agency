/*
 * STACKLY Premium Authentication Modal Script
 * Features: Dynamic DOM Injection, Smooth Height Transitions, Sequential Slider, Regex Validations, Password Strength Indicator
 */

(function () {

    let lastActiveElement = null;
    let currentRole = 'user'; // Defaults to user role

    // 1. DYNAMICALLY INJECT AUTH MODAL HTML TO PREVENT LAYOUT DUPLICATION
    function injectAuthModal() {
        if (document.getElementById('auth-modal-overlay')) return; // Avoid double injection

        const overlay = document.createElement('div');
        overlay.id = 'auth-modal-overlay';
        overlay.className = 'auth-modal-overlay';

        // Setup internal markup
        overlay.innerHTML = `
            <div class="auth-modal-card" id="auth-modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-card-title">
                
                <!-- Close Button -->
                <button type="button" class="auth-modal-close" id="auth-modal-close" aria-label="Close authentication panel">&times;</button>
                
                <!-- Logo & Heading -->
                <div class="auth-header">
        
                    <h2 class="auth-title" id="auth-card-title">Welcome</h2>
                    <p class="auth-subtitle" id="auth-card-subtitle">Login to continue</p>
                </div>

                <!-- Tabs (Only shown on Login panel) -->
                <div class="auth-modal-tabs" id="auth-modal-tabs">
                    <button type="button" class="auth-tab-btn active" id="auth-tab-user">User Login</button>
                    <button type="button" class="auth-tab-btn" id="auth-tab-admin">Admin Login</button>
                </div>

                <!-- Sliding Viewport -->
                <div class="auth-slider-viewport">
                    <div class="auth-slider-wrapper" id="auth-slider-wrapper">
                        
                        <!-- PANE 1: LOGIN FORM -->
                        <div class="auth-slide-pane" id="pane-login">
                            <form id="modal-login-form" novalidate>
                                <!-- Email Address -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="email" id="modal-login-email" class="form-input" placeholder="Email Address" required>
                                        <i class="fa-regular fa-envelope input-icon"></i>
                                        <label for="modal-login-email" class="form-label-floating">Email Address</label>
                                    </div>
                                    <div class="error-msg" id="modal-login-email-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Email address is required.</span>
                                    </div>
                                </div>
                                
                                <!-- Password -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="password" id="modal-login-password" class="form-input" placeholder="Password" required>
                                        <i class="fa-solid fa-lock input-icon"></i>
                                        <label for="modal-login-password" class="form-label-floating">Password</label>
                                        <button type="button" class="password-toggle" onclick="toggleModalPassword('modal-login-password', this)">
                                            <i class="fa-regular fa-eye"></i>
                                        </button>
                                    </div>
                                    <div class="error-msg" id="modal-login-password-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Password is required.</span>
                                    </div>
                                </div>

                                <!-- Remember & Forgot -->
                                <div class="form-options">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="modal-login-remember">
                                        Remember Me
                                    </label>
                                    <a href="javascript:void(0)" class="forgot-link" onclick="showForgotPasswordForm()">Forgot Password?</a>
                                </div>

                                <!-- Submit -->
                                <button type="submit" class="btn-submit" id="btn-login-submit">
                                    <span>submit</span>
                                </button>

                                <p class="auth-switch-text">Don't have an account? <a href="javascript:void(0)" onclick="showSignupForm()">Sign Up</a></p>
                            </form>
                        </div>

                        <!-- PANE 2: SIGNUP FORM -->
                        <div class="auth-slide-pane" id="pane-signup">
                            <form id="modal-signup-form" novalidate>
                                <!-- Full Name -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input
    type="text"
    id="modal-signup-name"
    class="form-input"
    placeholder="Full Name"
    pattern="[A-Za-z\s]+"
    title="Please enter only alphabets."
    oninput="this.value = this.value.replace(/[^A-Za-z\s]/g, '')"
    required>

<i class="fa-regular fa-user input-icon"></i>
<label for="modal-signup-name" class="form-label-floating">Full Name</label>
                                    </div>
                                    <div class="error-msg" id="modal-signup-name-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Full Name is required.</span>
                                    </div>
                                </div>

                                <!-- Email Address -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="email" id="modal-signup-email" class="form-input" placeholder="Email Address" required>
                                        <i class="fa-regular fa-envelope input-icon"></i>
                                        <label for="modal-signup-email" class="form-label-floating">Email Address</label>
                                    </div>
                                    <div class="error-msg" id="modal-signup-email-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Valid email is required.</span>
                                    </div>
                                </div>

                                <!-- Mobile Number -->
                                <div class="form-group">
                                    <div class="input-container">
                                       <input
    type="tel"
    id="modal-signup-mobile"
    class="form-input"
    placeholder="Mobile Number"
    pattern="[0-9]{10,15}"
    inputmode="numeric"
    maxlength="15"
    title="Please enter numbers only."
    oninput="this.value = this.value.replace(/[^0-9]/g, '')"
    required>

<i class="fa-solid fa-mobile-screen-button input-icon"></i>
<label for="modal-signup-mobile" class="form-label-floating">Mobile Number</label>
                                    </div>
                                    <div class="error-msg" id="modal-signup-mobile-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Mobile Number is required.</span>
                                    </div>
                                </div>

                                <!-- Company Name (Optional) -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="text" id="modal-signup-company" class="form-input" placeholder="Company Name (Optional)">
                                        <i class="fa-regular fa-building input-icon"></i>
                                        <label for="modal-signup-company" class="form-label-floating">Company Name (Optional)</label>
                                    </div>
                                </div>

                                <!-- Password -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="password" id="modal-signup-password" class="form-input" placeholder="Password" required>
                                        <i class="fa-solid fa-lock input-icon"></i>
                                        <label for="modal-signup-password" class="form-label-floating">Password</label>
                                        <button type="button" class="password-toggle" onclick="toggleModalPassword('modal-signup-password', this)">
                                            <i class="fa-regular fa-eye"></i>
                                        </button>
                                    </div>
                                    <!-- Strength Meter -->
                                    <div class="pwd-strength-container" id="pwd-strength-container">
                                        <div class="pwd-strength-bar"></div>
                                        <div class="pwd-strength-bar"></div>
                                        <div class="pwd-strength-bar"></div>
                                    </div>
                                    <span class="pwd-strength-label" id="pwd-strength-label">Password Strength</span>
                                    <div class="error-msg" id="modal-signup-password-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Password must be at least 8 characters.</span>
                                    </div>
                                </div>

                                <!-- Confirm Password -->
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="password" id="modal-signup-confirm" class="form-input" placeholder="Confirm Password" required>
                                        <i class="fa-solid fa-lock input-icon"></i>
                                        <label for="modal-signup-confirm" class="form-label-floating">Confirm Password</label>
                                        <button type="button" class="password-toggle" onclick="toggleModalPassword('modal-signup-confirm', this)">
                                            <i class="fa-regular fa-eye"></i>
                                        </button>
                                    </div>
                                    <div class="error-msg" id="modal-signup-confirm-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Passwords must match.</span>
                                    </div>
                                </div>

                                <!-- Terms Checkbox -->
                                <div class="form-options" style="justify-content: flex-start; gap: 8px;">
                                    <label class="checkbox-container">
                                        <input type="checkbox" id="modal-signup-terms" required>
                                        I agree to the Terms & Conditions
                                    </label>
                                </div>
                                <div class="error-msg" id="modal-signup-terms-error" style="margin-top: -15px; margin-bottom: 15px;">
                                    <i class="fa-solid fa-circle-exclamation"></i>
                                    <span>You must accept terms to continue.</span>
                                </div>

                                <!-- Submit -->
                                <button type="submit" class="btn-submit" id="btn-signup-submit">
                                    <span>Create Account</span>
                                </button>

                                <p class="auth-switch-text">Already have an account? <a href="javascript:void(0)" onclick="showLoginForm()">Login</a></p>
                            </form>
                        </div>

                        <!-- PANE 3: FORGOT PASSWORD -->
                        <div class="auth-slide-pane" id="pane-forgot">
                            <form id="modal-forgot-form" novalidate>
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="email" id="modal-forgot-email" class="form-input" placeholder="Email Address" required>
                                        <i class="fa-regular fa-envelope input-icon"></i>
                                        <label for="modal-forgot-email" class="form-label-floating">Email Address</label>
                                    </div>
                                    <div class="error-msg" id="modal-forgot-email-error">
                                        <i class="fa-solid fa-circle-exclamation"></i>
                                        <span>Valid email is required.</span>
                                    </div>
                                </div>

                                <!-- Submit -->
                                <button type="submit" class="btn-submit" id="btn-forgot-submit">
                                    <span>Send Reset Link</span>
                                </button>

                                <p class="auth-switch-text"><a href="javascript:void(0)" onclick="showLoginForm()">Back to Login</a></p>
                            </form>
                        </div>

                        <!-- PANE 4: SUCCESS VIEW -->
                        <div class="auth-slide-pane" id="pane-success">
                            <div class="success-panel-content">
                                <div class="success-icon-wrapper">
                                    <i class="fa-solid fa-circle-check"></i>
                                </div>
                                <h3 class="success-title" id="success-title">Account Created!</h3>
                                <p class="success-desc" id="success-desc">Welcome to the Stackly digital experience. You can now login using your new credentials.</p>
                                <button type="button" class="btn-submit" onclick="showLoginForm()">Continue to Login</button>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        `;

        document.body.appendChild(overlay);

        // Bind inner event listeners
        document.getElementById('auth-modal-close').addEventListener('click', closeLoginModal);
        document.getElementById('auth-modal-overlay').addEventListener('click', (e) => {
            if (e.target === overlay) closeLoginModal();
        });

        // Setup tab buttons click triggers
        const tabUser = document.getElementById('auth-tab-user');
        const tabAdmin = document.getElementById('auth-tab-admin');

        tabUser.addEventListener('click', () => switchAuthRole('user'));
        tabAdmin.addEventListener('click', () => switchAuthRole('admin'));

        // Form submit listeners
        document.getElementById('modal-login-form').addEventListener('submit', validateLogin);
        document.getElementById('modal-signup-form').addEventListener('submit', validateSignup);
        document.getElementById('modal-forgot-form').addEventListener('submit', validateForgotPassword);

        // Password strength indicators trigger
        const signupPwdInput = document.getElementById('modal-signup-password');
        signupPwdInput.addEventListener('input', checkPasswordStrength);

        // Dynamic input listener to clear validation errors in real-time
        const formInputs = overlay.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('is-invalid');
                const group = input.closest('.form-group');
                if (group) {
                    const errorMsg = group.querySelector('.error-msg');
                    if (errorMsg) {
                        errorMsg.style.display = 'none';
                    }
                }
                adjustHeight();
            });
        });

        const termsInput = document.getElementById('modal-signup-terms');
        if (termsInput) {
            termsInput.addEventListener('change', () => {
                if (termsInput.checked) {
                    const termsError = document.getElementById('modal-signup-terms-error');
                    if (termsError) termsError.style.display = 'none';
                    termsInput.classList.remove('is-invalid');
                    adjustHeight();
                }
            });
        }
    }

    // --- VIEW SWITCHING FUNCTIONS ---
    function switchAuthRole(role) {
        const tabUser = document.getElementById('auth-tab-user');
        const tabAdmin = document.getElementById('auth-tab-admin');
        const submitBtn = document.getElementById('btn-login-submit');

        if (!tabUser || !tabAdmin || !submitBtn) return;

        currentRole = role;

        if (role === 'user') {
            tabUser.classList.add('active');
            tabAdmin.classList.remove('active');
            submitBtn.querySelector('span').textContent = 'Access Client Dashboard';
        } else {
            tabUser.classList.remove('active');
            tabAdmin.classList.add('active');
            submitBtn.querySelector('span').textContent = 'Access Admin Panel';
        }
    }

    function showLoginForm() {
        slideWrapper(0);
        document.getElementById('auth-modal-tabs').classList.remove('hidden');
        document.getElementById('auth-card-title').textContent = 'Welcome to Stackly';
        document.getElementById('auth-card-subtitle').textContent = 'Login to continue';
        adjustHeight();
    }

    // Expose this globally to switch views smoothly
    function showSignupForm() {
        slideWrapper(1);
        document.getElementById('auth-modal-tabs').classList.add('hidden');
        document.getElementById('auth-card-title').textContent = 'Create Account';
        document.getElementById('auth-card-subtitle').textContent = 'Join the digital experience';
        adjustHeight();
    }

    function showForgotPasswordForm() {
        slideWrapper(2);
        document.getElementById('auth-modal-tabs').classList.add('hidden');
        document.getElementById('auth-card-title').textContent = 'Reset Password';
        document.getElementById('auth-card-subtitle').textContent = 'Receive recovery instructions';
        adjustHeight();
    }

    function showSuccessView(title, message) {
        document.getElementById('success-title').textContent = title;
        document.getElementById('success-desc').textContent = message;
        slideWrapper(3);
        document.getElementById('auth-modal-tabs').classList.add('hidden');
        document.getElementById('auth-card-title').textContent = 'Success';
        document.getElementById('auth-card-subtitle').textContent = 'Process completed';
        adjustHeight();
    }

    function slideWrapper(index) {
        const wrapper = document.getElementById('auth-slider-wrapper');
        if (wrapper) {
            // Slides by increments of -25% (4 panels)
            wrapper.style.transform = `translateX(-${index * 25}%)`;
            updateTabIndices(index);
        }
    }

    function updateTabIndices(activeIndex) {
        const panes = ['pane-login', 'pane-signup', 'pane-forgot', 'pane-success'];
        panes.forEach((paneId, index) => {
            const pane = document.getElementById(paneId);
            if (!pane) return;
            const focusables = pane.querySelectorAll('input, button, a');
            if (index === activeIndex) {
                focusables.forEach(el => {
                    el.removeAttribute('tabindex');
                });
            } else {
                focusables.forEach(el => {
                    el.setAttribute('tabindex', '-1');
                });
            }
        });

        // Ensure close button is focusable
        const closeBtn = document.getElementById('auth-modal-close');
        if (closeBtn) closeBtn.removeAttribute('tabindex');
    }

    // Adjust container height dynamically based on active pane scroll height
    function adjustHeight() {
        const card = document.getElementById('auth-modal-card');
        const wrapper = document.getElementById('auth-slider-wrapper');
        if (!card || !wrapper) return;

        // Determine current active pane index
        const transformText = wrapper.style.transform || 'translateX(0%)';
        const percentMatch = transformText.match(/-?\d+/);
        const percent = percentMatch ? parseInt(percentMatch[0], 10) : 0;
        const index = Math.min(Math.max(Math.abs(percent / 25), 0), 3);

        const panes = ['pane-login', 'pane-signup', 'pane-forgot', 'pane-success'];
        const activePane = document.getElementById(panes[index]);
        if (!activePane) return;

        // Measure heights dynamically
        const header = card.querySelector('.auth-header');
        const tabs = document.getElementById('auth-modal-tabs');

        const headerHeight = header ? header.offsetHeight + parseFloat(window.getComputedStyle(header).marginBottom) : 0;
        const tabsHeight = (tabs && !tabs.classList.contains('hidden')) ? tabs.offsetHeight + parseFloat(window.getComputedStyle(tabs).marginBottom) : 0;
        const paneHeight = activePane.scrollHeight;

        // Calculate padding of card
        const cardStyle = window.getComputedStyle(card);
        const paddingY = parseFloat(cardStyle.paddingTop) + parseFloat(cardStyle.paddingBottom);

        const totalHeight = headerHeight + tabsHeight + paneHeight + paddingY;
        card.style.height = `${totalHeight}px`;
    }

    // Expose password toggle dynamically for dynamic overlays
    function toggleModalPassword(inputId, buttonEl) {
        const input = document.getElementById(inputId);
        if (!input) return;

        const icon = buttonEl.querySelector('i');
        if (!icon) return;

        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fa-regular fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fa-regular fa-eye';
        }
    }

    // --- FORM VALIDATIONS & ACTIONS ---

    // Validations: Login
    function validateLogin(e) {
        e.preventDefault();

        const emailInput = document.getElementById('modal-login-email');
        const passwordInput = document.getElementById('modal-login-password');

        const emailError = document.getElementById('modal-login-email-error');
        const passwordError = document.getElementById('modal-login-password-error');

        if (!emailInput || !passwordInput || !emailError || !passwordError) return;

        let isValid = true;

        // Reset validation layouts
        emailError.style.display = 'none';
        passwordError.style.display = 'none';
        emailInput.classList.remove('is-invalid');
        passwordInput.classList.remove('is-invalid');

        // Validate Email
        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailVal === '') {
            emailError.querySelector('span').textContent = 'Email address is required.';
            emailError.style.display = 'flex';
            emailInput.classList.add('is-invalid');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            emailError.querySelector('span').textContent = 'Please enter a valid email format.';
            emailError.style.display = 'flex';
            emailInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Password
        const passwordVal = passwordInput.value;
        if (passwordVal === '') {
            passwordError.querySelector('span').textContent = 'Password is required.';
            passwordError.style.display = 'flex';
            passwordInput.classList.add('is-invalid');
            isValid = false;
        }

        if (isValid) {
            // Retrieve name from email or lookup registration database
            const emailVal = emailInput.value.trim();
            let loggedInName = '';

            try {
                const registeredUsers = JSON.parse(localStorage.getItem('stackly_registered_users')) || {};
                loggedInName = registeredUsers[emailVal.toLowerCase()];
            } catch (e) { }

            if (!loggedInName) {
                const namePart = emailVal.split('@')[0];
                const cleanName = namePart.replace(/[._\-0-9]+/g, ' ').trim();
                loggedInName = cleanName.split(/\s+/).map(word => {
                    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
                }).join(' ');
            }

            localStorage.setItem('stackly_logged_in_name', loggedInName);

            // Trigger processing spinner
            const submitBtn = document.getElementById('btn-login-submit');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying...';

            setTimeout(() => {
                if (currentRole === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else {
                    window.location.href = 'user-dashboard.html';
                }
            }, 1500);
        } else {
            // Readjust height to capture newly displayed error slots
            setTimeout(adjustHeight, 50);
        }
    }

    // Validations: Signup
    function validateSignup(e) {
        e.preventDefault();

        const nameInput = document.getElementById('modal-signup-name');
        const emailInput = document.getElementById('modal-signup-email');
        const mobileInput = document.getElementById('modal-signup-mobile');
        const passwordInput = document.getElementById('modal-signup-password');
        const confirmInput = document.getElementById('modal-signup-confirm');
        const termsInput = document.getElementById('modal-signup-terms');

        const nameError = document.getElementById('modal-signup-name-error');
        const emailError = document.getElementById('modal-signup-email-error');
        const mobileError = document.getElementById('modal-signup-mobile-error');
        const passwordError = document.getElementById('modal-signup-password-error');
        const confirmError = document.getElementById('modal-signup-confirm-error');
        const termsError = document.getElementById('modal-signup-terms-error');

        let isValid = true;

        // Reset errors
        [nameError, emailError, mobileError, passwordError, confirmError, termsError].forEach(err => err.style.display = 'none');
        [nameInput, emailInput, mobileInput, passwordInput, confirmInput].forEach(inp => inp.classList.remove('is-invalid'));
        if (termsInput) termsInput.classList.remove('is-invalid');

        // Validate Full Name
        if (nameInput.value.trim() === '') {
            nameError.style.display = 'flex';
            nameInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.style.display = 'flex';
            emailInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Mobile Number
        const mobileVal = mobileInput.value.trim().replace(/\D/g, ''); // strip symbols
        if (mobileVal.length < 10) {
            mobileError.style.display = 'flex';
            mobileInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Password strength / min length
        const passwordVal = passwordInput.value;
        if (passwordVal.length < 8) {
            passwordError.style.display = 'flex';
            passwordInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Match
        if (confirmInput.value === '' || confirmInput.value !== passwordVal) {
            confirmError.style.display = 'flex';
            confirmInput.classList.add('is-invalid');
            isValid = false;
        }

        // Validate Terms Checkbox
        if (termsInput && !termsInput.checked) {
            termsError.style.display = 'flex';
            termsInput.classList.add('is-invalid');
            isValid = false;
        }

        if (isValid) {
            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();

            try {
                const registeredUsers = JSON.parse(localStorage.getItem('stackly_registered_users')) || {};
                registeredUsers[emailVal.toLowerCase()] = nameVal;
                localStorage.setItem('stackly_registered_users', JSON.stringify(registeredUsers));
            } catch (e) { }

            const submitBtn = document.getElementById('btn-signup-submit');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating Account...';

            setTimeout(() => {
                // Clear fields
                [nameInput, emailInput, mobileInput, passwordInput, confirmInput].forEach(i => i.value = '');
                if (termsInput) termsInput.checked = false;
                document.getElementById('pwd-strength-container').className = 'pwd-strength-container';
                document.getElementById('pwd-strength-label').textContent = 'Password Strength';
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Create Account';

                // Display success
                showSuccessView('Account Created!', 'Welcome to Stackly Digital Agency. You can now login using your credentials.');
            }, 1500);
        } else {
            // Readjust height to capture newly displayed error slots
            setTimeout(adjustHeight, 50);
        }
    }

    // Validations: Forgot Password
    function validateForgotPassword(e) {
        e.preventDefault();

        const emailInput = document.getElementById('modal-forgot-email');
        const emailError = document.getElementById('modal-forgot-email-error');

        if (!emailInput || !emailError) return;

        let isValid = true;

        emailError.style.display = 'none';
        emailInput.classList.remove('is-invalid');

        // Validate Format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.style.display = 'flex';
            emailInput.classList.add('is-invalid');
            isValid = false;
        }

        if (isValid) {
            const submitBtn = document.getElementById('btn-forgot-submit');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Link...';

            setTimeout(() => {
                emailInput.value = '';
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Reset Link';

                showSuccessView('Reset Link Sent!', 'We have sent password recovery instructions to your email address.');
            }, 1500);
        } else {
            setTimeout(adjustHeight, 50);
        }
    }

    // Password strength check
    function checkPasswordStrength() {
        const input = document.getElementById('modal-signup-password');
        const strengthBarContainer = document.getElementById('pwd-strength-container');
        const strengthLabel = document.getElementById('pwd-strength-label');

        if (!input || !strengthBarContainer || !strengthLabel) return;

        const val = input.value;
        strengthBarContainer.className = 'pwd-strength-container'; // Reset classes

        if (val.length === 0) {
            strengthLabel.textContent = 'Password Strength';
            return;
        }

        if (val.length < 8) {
            strengthBarContainer.classList.add('strength-weak');
            strengthLabel.textContent = 'Too short (min. 8 characters)';
            strengthLabel.style.color = '#EF4444';
            return;
        }

        // Test complexity rules
        const hasUpperCase = /[A-Z]/.test(val);
        const hasLowerCase = /[a-z]/.test(val);
        const hasNumbers = /\d/.test(val);
        const hasNonalphas = /\W/.test(val);

        const score = hasUpperCase + hasLowerCase + hasNumbers + hasNonalphas;

        if (score <= 2) {
            strengthBarContainer.classList.add('strength-weak');
            strengthLabel.textContent = 'Weak';
            strengthLabel.style.color = '#EF4444';
        } else if (score === 3) {
            strengthBarContainer.classList.add('strength-medium');
            strengthLabel.textContent = 'Medium';
            strengthLabel.style.color = '#F59E0B';
        } else {
            strengthBarContainer.classList.add('strength-strong');
            strengthLabel.textContent = 'Strong!';
            strengthLabel.style.color = '#10B981';
        }
    }

    // --- MODAL UTILITIES ---

    function openLoginModal() {
        // Initialize HTML modal on demand if missing
        injectAuthModal();

        lastActiveElement = document.activeElement;

        const overlay = document.getElementById('auth-modal-overlay');
        if (overlay) {
            overlay.classList.add('open');
            document.body.style.overflow = 'hidden'; // lock scrolling

            // Go to login pane by default
            showLoginForm();

            // Focus on first input
            setTimeout(() => {
                const emailInput = document.getElementById('modal-login-email');
                if (emailInput) emailInput.focus();
            }, 100);
        }
    }

    function closeLoginModal() {
        const overlay = document.getElementById('auth-modal-overlay');
        if (overlay) {
            overlay.classList.remove('open');
            document.body.style.overflow = ''; // unlock scrolling

            // Restore focus to pre-modal trigger
            if (lastActiveElement) {
                lastActiveElement.focus();
            }

            // Reset fields
            setTimeout(() => {
                const forms = ['modal-login-form', 'modal-signup-form', 'modal-forgot-form'];
                forms.forEach(f => {
                    const form = document.getElementById(f);
                    if (form) form.reset();
                });
                clearErrors();
            }, 400);
        }
    }

    function clearErrors() {
        const overlay = document.getElementById('auth-modal-overlay');
        if (!overlay) return;

        const inputs = overlay.querySelectorAll('.form-input');
        inputs.forEach(inp => {
            inp.classList.remove('is-invalid');
        });

        const errors = overlay.querySelectorAll('.error-msg');
        errors.forEach(err => {
            err.style.display = 'none';
        });

        const termsError = document.getElementById('modal-signup-terms-error');
        if (termsError) termsError.style.display = 'none';

        const termsInput = document.getElementById('modal-signup-terms');
        if (termsInput) termsInput.classList.remove('is-invalid');
    }

    function handleTabKey(e) {
        const overlay = document.getElementById('auth-modal-overlay');
        if (!overlay || !overlay.classList.contains('open')) return;

        const card = document.getElementById('auth-modal-card');
        const focusableElements = card.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');

        const visibleFocusable = Array.from(focusableElements).filter(el => {
            return el.offsetWidth > 0 && el.offsetHeight > 0 && el.getAttribute('tabindex') !== '-1' && !el.disabled;
        });

        if (visibleFocusable.length === 0) return;

        const firstEl = visibleFocusable[0];
        const lastEl = visibleFocusable[visibleFocusable.length - 1];

        if (e.shiftKey) { // Shift + Tab
            if (document.activeElement === firstEl) {
                lastEl.focus();
                e.preventDefault();
            }
        } else { // Tab
            if (document.activeElement === lastEl) {
                firstEl.focus();
                e.preventDefault();
            }
        }
    }

    // Keyboard ESC closes popup, Tab trap
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLoginModal();
        }
        if (e.key === 'Tab') {
            handleTabKey(e);
        }
    });

    // --- EXPOSE ALL REUSABLE FUNCTIONS GLOBALLY ---
    window.openLoginModal = openLoginModal;
    window.closeLoginModal = closeLoginModal;
    window.showLoginForm = showLoginForm;
    window.showSignupForm = showSignupForm;
    window.showForgotPasswordForm = showForgotPasswordForm;
    window.toggleModalPassword = toggleModalPassword;
    window.validateLogin = validateLogin;
    window.validateSignup = validateSignup;
    window.validateForgotPassword = validateForgotPassword;

    // --- TRIGGER CONFIGURATOR ---
    function setupLoginTriggers() {
        // Intercept standard triggers and navigation clicks on DOM load
        const triggers = document.querySelectorAll('.btn-login, a[href="login.html"], .mobile-link[href="login.html"]');
        triggers.forEach(trigger => {
            // Strip href so standard navigation is blocked
            trigger.setAttribute('data-href', trigger.getAttribute('href'));
            trigger.setAttribute('href', 'javascript:void(0)');

            // Bind open modal directly
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                openLoginModal();
            });
        });
    }

    // Setup direct trigger if URL contains trigger=login
    function checkUrlTrigger() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('trigger') === 'login') {
            openLoginModal();
            // Clean URL query parameters
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    // Initialize triggers on load
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
        setupLoginTriggers();
        checkUrlTrigger();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            setupLoginTriggers();
            checkUrlTrigger();
        });
    }

    // Recalculate heights on browser resize or orientation change
    window.addEventListener('resize', () => {
        const overlay = document.getElementById('auth-modal-overlay');
        if (overlay && overlay.classList.contains('open')) {
            adjustHeight();
        }
    });

})();
