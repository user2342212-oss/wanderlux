

'use strict';

// ============================================================
// VALIDATION UTILITIES
// ============================================================

const Validation = {

  // Email validation pattern
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

  // Phone validation pattern (Australian format)
  phonePattern: /^(\+?61|0)?[2-8](?:\d{8}|\d{2}\s\d{4}\s\d{4}|\s\d{4}\s\d{4})$/,

  // URL validation pattern
  urlPattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,

  // ============================================================
  // EMAIL VALIDATION
  // ============================================================
  
  isValidEmail(email) {
    return this.emailPattern.test(email.trim());
  },

  // ============================================================
  // PHONE VALIDATION (Australian)
  // ============================================================
  
  isValidPhone(phone) {
    return this.phonePattern.test(phone.replace(/\s/g, ''));
  },

  // ============================================================
  // TEXT VALIDATION
  // ============================================================
  
  isValidText(text, minLength = 2) {
    return text.trim().length >= minLength;
  },

  // ============================================================
  // NUMBER VALIDATION
  // ============================================================
  
  isValidNumber(value, min = 0, max = Infinity) {
    const num = parseFloat(value);
    const parsedMin = min !== null && min !== undefined && min !== '' ? Number(min) : -Infinity;
    const parsedMax = max !== null && max !== undefined && max !== '' ? Number(max) : Infinity;
    return !isNaN(num) && num >= parsedMin && num <= parsedMax;
  },

  // ============================================================
  // DATE VALIDATION
  // ============================================================
  
  isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  },

  // Future date validation (for travel dates)
  isFutureDate(dateString) {
    const date = new Date(dateString);
    return date > new Date();
  },

  // ============================================================
  // PASSWORD VALIDATION
  // ============================================================
  
  isValidPassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    return password.length >= 8 &&
           /[A-Z]/.test(password) &&
           /[a-z]/.test(password) &&
           /\d/.test(password);
  },

  // ============================================================
  // FORM FIELD VALIDATION
  // ============================================================
  
  validateField(field) {
    const value = field.value.trim();
    const type = field.type || field.tagName.toLowerCase();
    const fieldName = field.name || field.id;
    let isValid = true;
    let errorMsg = '';

    // Required field check
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMsg = `${this.formatFieldName(fieldName)} is required.`;
    } else {
      // Type-specific validation
      switch (type) {
        case 'email':
          if (value && !this.isValidEmail(value)) {
            isValid = false;
            errorMsg = 'Please enter a valid email address.';
          }
          break;

        case 'tel':
          if (value && !this.isValidPhone(value)) {
            isValid = false;
            errorMsg = 'Please enter a valid Australian phone number.';
          }
          break;

        case 'url':
          if (value && !this.urlPattern.test(value)) {
            isValid = false;
            errorMsg = 'Please enter a valid URL.';
          }
          break;

        case 'date':
          if (value) {
            if (!this.isValidDate(value)) {
              isValid = false;
              errorMsg = 'Please enter a valid date.';
            } else if (field.getAttribute('data-future') && !this.isFutureDate(value)) {
              isValid = false;
              errorMsg = 'Please select a future date.';
            }
          }
          break;

        case 'number':
        case 'range':
          if (value) {
            const min = field.getAttribute('min');
            const max = field.getAttribute('max');
            if (!this.isValidNumber(value, min, max)) {
              isValid = false;
              if (min && max) {
                errorMsg = `Please enter a valid number between ${min} and ${max}.`;
              } else if (min) {
                errorMsg = `Please enter a valid number of ${min} or more.`;
              } else {
                errorMsg = 'Please enter a valid number.';
              }
            }
          }
          break;

        case 'textarea':
        case 'text':
          if (value && value.length < 2) {
            isValid = false;
            errorMsg = `${this.formatFieldName(fieldName)} must be at least 2 characters.`;
          }
          break;

        case 'select':
        case 'select-one':
        case 'select-multiple':
          if (!value) {
            isValid = false;
            errorMsg = `Please select ${this.formatFieldName(fieldName)}.`;
          }
          break;

        case 'checkbox':
          if (field.hasAttribute('required') && !field.checked) {
            isValid = false;
            errorMsg = 'You must accept this to continue.';
          }
          break;

        case 'radio':
          const radioGroup = document.querySelector(`input[name="${field.name}"]:checked`);
          if (field.hasAttribute('required') && !radioGroup) {
            isValid = false;
            errorMsg = 'Please select an option.';
          }
          break;
      }
    }

    return { isValid, errorMsg };
  },

  // ============================================================
  // DISPLAY ERROR MESSAGE
  // ============================================================
  
  showError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');

    let errorEl = field.parentElement.querySelector('.form-error-msg');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'form-error-msg';
      field.parentElement.appendChild(errorEl);
    }

    errorEl.innerHTML = `<i class="fa-solid fa-exclamation-circle"></i> ${message}`;
    errorEl.setAttribute('role', 'alert');
    errorEl.style.display = 'block';
  },

  // ============================================================
  // CLEAR ERROR MESSAGE
  // ============================================================
  
  clearError(field) {
    field.classList.remove('error');
    const errorEl = field.parentElement.querySelector('.form-error-msg');
    if (errorEl) {
      errorEl.style.display = 'none';
      errorEl.removeAttribute('role');
    }
  },

  // ============================================================
  // SHOW SUCCESS STATE
  // ============================================================
  
  showSuccess(field) {
    field.classList.remove('error');
    field.classList.add('success');
    this.clearError(field);
  },

  // ============================================================
  // FORMAT FIELD NAME FOR MESSAGES
  // ============================================================
  
  formatFieldName(name) {
    return name
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/_/g, ' ')
      .trim();
  },

  // ============================================================
  // VALIDATE ENTIRE FORM
  // ============================================================
  
  validateForm(form) {
    if (!form) return false;

    const fields = form.querySelectorAll('input, textarea, select');
    let isFormValid = true;

    fields.forEach(field => {
      // Skip hidden fields and disabled fields
      if (field.type === 'hidden' || field.disabled) return;

      const { isValid, errorMsg } = this.validateField(field);

      if (!isValid) {
        this.showError(field, errorMsg);
        isFormValid = false;
      } else {
        this.showSuccess(field);
      }
    });

    return isFormValid;
  },

  // ============================================================
  // REAL-TIME FIELD VALIDATION
  // ============================================================
  
  attachRealTimeValidation(field) {
    const validateAndShow = () => {
      const { isValid, errorMsg } = this.validateField(field);
      if (!isValid && field.value.trim()) {
        this.showError(field, errorMsg);
      } else if (isValid && field.value.trim()) {
        this.showSuccess(field);
      } else {
        this.clearError(field);
      }
    };

    field.addEventListener('blur', validateAndShow);
    field.addEventListener('change', validateAndShow);

    // Debounced input event
    let timeout;
    field.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(validateAndShow, 500);
    });
  },

  // ============================================================
  // SHOW FORM MESSAGE (Success/Error Box)
  // ============================================================
  
  showFormMessage(form, type = 'success', message = '') {
    const selector = type === 'success' ? '.form-success-box' : '.form-error-box';
    const messageBox = form.querySelector(selector);

    if (messageBox) {
      messageBox.classList.add('visible');
      const textEl = messageBox.querySelector('p') || messageBox;
      if (message) {
        textEl.textContent = message;
      }

      // Auto-hide after 5 seconds
      setTimeout(() => {
        messageBox.classList.remove('visible');
      }, 5000);
    }
  }
};

// ============================================================
// INITIALIZE FORM VALIDATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Attach real-time validation to all form fields
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    const fields = form.querySelectorAll('input, textarea, select');
    fields.forEach(field => {
      // Skip hidden fields
      if (field.type !== 'hidden') {
        Validation.attachRealTimeValidation(field);
      }
    });

    // Handle form submission with validation
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (Validation.validateForm(form)) {
        // Form is valid - handle submission
        Validation.showFormMessage(form, 'success', 'Success! We\'ll be in touch soon.');
        
        // Optional: Reset form
        setTimeout(() => {
          form.reset();
          const fields = form.querySelectorAll('input, textarea, select');
          fields.forEach(field => Validation.clearError(field));
        }, 1500);
      } else {
        // Form is invalid
        Validation.showFormMessage(form, 'error', 'Please correct the errors above and try again.');
      }
    });
  });
});

// ============================================================
// EXPORT FOR USE IN CALCULATOR
// ============================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Validation;
}

console.log('WanderLux Validation Script Loaded ✓');
