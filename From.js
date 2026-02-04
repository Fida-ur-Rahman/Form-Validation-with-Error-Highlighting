  // DOM elements
        const form = document.getElementById('registrationForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const submitBtn = document.getElementById('submitBtn');
        const successMessage = document.getElementById('successMessage');
        
        // Validation functions
        function validateName() {
            const name = nameInput.value.trim();
            const nameGroup = document.getElementById('nameGroup');
            const nameLengthReq = document.getElementById('nameLengthReq');
            
            if (name.length === 0) {
                updateValidationState(nameGroup, false, "Name is required");
                updateRequirementIcon(nameLengthReq, false);
                return false;
            }
            
            if (name.length >= 3) {
                updateValidationState(nameGroup, true);
                updateRequirementIcon(nameLengthReq, true);
                return true;
            } else {
                updateValidationState(nameGroup, false, "Name must be at least 3 characters long");
                updateRequirementIcon(nameLengthReq, false);
                return false;
            }
        }
        
        function validateEmail() {
            const email = emailInput.value.trim();
            const emailGroup = document.getElementById('emailGroup');
            const emailFormatReq = document.getElementById('emailFormatReq');
            
            if (email.length === 0) {
                updateValidationState(emailGroup, false, "Email is required");
                updateRequirementIcon(emailFormatReq, false);
                return false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(email)) {
                updateValidationState(emailGroup, true);
                updateRequirementIcon(emailFormatReq, true);
                return true;
            } else {
                updateValidationState(emailGroup, false, "Please enter a valid email address");
                updateRequirementIcon(emailFormatReq, false);
                return false;
            }
        }
        
        function validatePassword() {
            const password = passwordInput.value;
            const passwordGroup = document.getElementById('passwordGroup');
            const passwordLengthReq = document.getElementById('passwordLengthReq');
            const passwordNumberReq = document.getElementById('passwordNumberReq');
            
            if (password.length === 0) {
                updateValidationState(passwordGroup, false, "Password is required");
                updateRequirementIcon(passwordLengthReq, false);
                updateRequirementIcon(passwordNumberReq, false);
                return false;
            }
            
            const hasMinLength = password.length >= 6;
            const hasNumber = /\d/.test(password);
            
            // Update individual requirement icons
            updateRequirementIcon(passwordLengthReq, hasMinLength);
            updateRequirementIcon(passwordNumberReq, hasNumber);
            
            if (hasMinLength && hasNumber) {
                updateValidationState(passwordGroup, true);
                return true;
            } else {
                let errorMessage = "Password must be ";
                if (!hasMinLength && !hasNumber) {
                    errorMessage += "at least 6 characters and include a number";
                } else if (!hasMinLength) {
                    errorMessage += "at least 6 characters";
                } else {
                    errorMessage += "at least one number";
                }
                
                updateValidationState(passwordGroup, false, errorMessage);
                return false;
            }
        }
        
        // Helper function to update validation state
        function updateValidationState(formGroup, isValid, errorMessage = "") {
            if (isValid) {
                formGroup.classList.remove('invalid');
                formGroup.classList.add('valid');
            } else {
                formGroup.classList.remove('valid');
                formGroup.classList.add('invalid');
                if (errorMessage) {
                    formGroup.querySelector('.error-message').textContent = errorMessage;
                }
                // Add shake animation for invalid input
                formGroup.classList.add('shake');
                setTimeout(() => {
                    formGroup.classList.remove('shake');
                }, 500);
            }
        }
        
        // Helper function to update requirement icons
        function updateRequirementIcon(requirementElement, isValid) {
            const icon = requirementElement.querySelector('i');
            if (isValid) {
                requirementElement.classList.remove('invalid');
                requirementElement.classList.add('valid');
                icon.className = 'fas fa-check-circle';
            } else {
                requirementElement.classList.remove('valid');
                requirementElement.classList.add('invalid');
                icon.className = 'fas fa-times-circle';
            }
        }
        
        // Function to update submit button state
        function updateSubmitButton() {
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isPasswordValid = validatePassword();
            
            if (isNameValid && isEmailValid && isPasswordValid) {
                submitBtn.disabled = false;
            } else {
                submitBtn.disabled = true;
            }
        }
        
        // Event listeners for real-time validation
        nameInput.addEventListener('input', () => {
            validateName();
            updateSubmitButton();
        });
        
        emailInput.addEventListener('input', () => {
            validateEmail();
            updateSubmitButton();
        });
        
        passwordInput.addEventListener('input', () => {
            validatePassword();
            updateSubmitButton();
        });
        
        // Form submission handler
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Final validation before submission
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isPasswordValid = validatePassword();
            
            if (isNameValid && isEmailValid && isPasswordValid) {
                // Show success message
                successMessage.style.display = 'block';
                
                // Reset form
                setTimeout(() => {
                    form.reset();
                    successMessage.style.display = 'none';
                    
                    // Reset validation states
                    document.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('valid', 'invalid');
                    });
                    
                    // Reset requirement icons
                    document.querySelectorAll('.requirements li').forEach(req => {
                        req.classList.remove('valid', 'invalid');
                        const icon = req.querySelector('i');
                        icon.className = 'fas fa-circle';
                    });
                    
                    // Disable submit button
                    submitBtn.disabled = true;
                    
                    // Scroll to top of form
                    document.querySelector('.header').scrollIntoView({ behavior: 'smooth' });
                }, 3000);
            }
        });
        
        // Initialize requirement icons
        document.querySelectorAll('.requirements li').forEach(req => {
            req.classList.add('invalid');
        });
