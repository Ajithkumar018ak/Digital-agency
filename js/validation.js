/*
 * Premium Digital Agency Website
 * Form Validation and Dynamic Feedback Script
 * Authors: Antigravity pair programming
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- GENERIC VALIDATOR HELPER ---
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const validatePhone = (phone) => {
        // Matches basic international layouts
        return String(phone).match(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/);
    };

    const setupFormValidation = (formId, submitSuccessCallback) => {
        const form = document.getElementById(formId);
        if (!form) return;

        const inputs = form.querySelectorAll('[required]');
        const statusDiv = form.querySelector('.form-submit-status') || document.createElement('div');
        
        if (!form.querySelector('.form-submit-status')) {
            statusDiv.className = 'form-submit-status';
            form.appendChild(statusDiv);
        }

        const clearError = (input) => {
            input.classList.remove('is-invalid');
            const errorMsg = input.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains('error-message')) {
                errorMsg.style.display = 'none';
            }
        };

        const showError = (input, message) => {
            input.classList.add('is-invalid');
            let errorMsg = input.nextElementSibling;
            if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                input.parentNode.insertBefore(errorMsg, input.nextSibling);
            }
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        };

        // Real-time clearing of errors
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    clearError(input);
                }
            });
            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    showError(input, 'This field is required');
                }
            });
        });

        // Submit listener
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            statusDiv.style.display = 'none';
            statusDiv.className = 'form-submit-status';

            inputs.forEach(input => {
                const val = input.value.trim();
                if (val === '') {
                    showError(input, 'This field is required');
                    isValid = false;
                } else if (input.type === 'email' && !validateEmail(val)) {
                    showError(input, 'Please enter a valid email address');
                    isValid = false;
                } else if (input.type === 'tel' && !validatePhone(val)) {
                    showError(input, 'Please enter a valid phone number');
                    isValid = false;
                } else {
                    clearError(input);
                }
            });

            if (isValid) {
                const submitBtn = form.querySelector('[type="submit"]');
                const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';
                
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                }

                // Simulate API call
                setTimeout(() => {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    }
                    
                    statusDiv.textContent = submitSuccessCallback ? submitSuccessCallback(form) : 'Form submitted successfully!';
                    statusDiv.classList.add('success');
                    form.reset();
                }, 1500);
            } else {
                statusDiv.textContent = 'Please fix the errors above and try again.';
                statusDiv.classList.add('error');
            }
        });
    };

    // --- INITIALIZE CONTACT FORM ---
    setupFormValidation('contact-form', (form) => {
        const name = form.querySelector('[name="name"]')?.value || 'there';
        return `Thank you, ${name}! Your inquiry has been received. Our team will contact you shortly.`;
    });

    // --- INITIALIZE CAREERS APPLICATION FORM ---
    setupFormValidation('apply-form', (form) => {
        const name = form.querySelector('[name="name"]')?.value || 'applicant';
        return `Thank you for applying, ${name}! Your application has been successfully submitted to our HR desk.`;
    });
});
