// Elements
const form = document.getElementById('regForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const phoneInput = document.getElementById('phone');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const phoneError = document.getElementById('phoneError');
const successMessage = document.getElementById('successMessage');

// Validators
function validateName() {
  const v = nameInput.value.trim();
  if (v.length === 0) {
    showInvalid(nameInput, nameError, 'Full name is required.');
    return false;
  }
  showValid(nameInput, nameError, 'Looks good.');
  return true;
}

function validateEmail() {
  const v = emailInput.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(v)) {
    showInvalid(emailInput, emailError, 'Invalid email format.');
    return false;
  }
  showValid(emailInput, emailError, 'Valid email.');
  return true;
}

function validatePassword() {
  const v = passwordInput.value;
  // at least 8 chars, at least one letter and one digit
  const re = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  if (!re.test(v)) {
    showInvalid(passwordInput, passwordError, 'Password must be ≥8 chars and include letters and numbers.');
    return false;
  }
  showValid(passwordInput, passwordError, 'Strong password.');
  return true;
}

function validatePhone() {
  const v = phoneInput.value.trim();
  const re = /^\d{10}$/;
  if (!re.test(v)) {
    showInvalid(phoneInput, phoneError, 'Enter a 10-digit phone number (digits only).');
    return false;
  }
  showValid(phoneInput, phoneError, 'Valid phone number.');
  return true;
}

// helpers
function showInvalid(inputEl, errorEl, message) {
  inputEl.classList.remove('valid');
  inputEl.classList.add('invalid');
  errorEl.textContent = message;
  errorEl.classList.remove('valid');
}

function showValid(inputEl, errorEl, message) {
  inputEl.classList.remove('invalid');
  inputEl.classList.add('valid');
  errorEl.textContent = message;
  errorEl.classList.add('valid');
}

// real-time listeners
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);
phoneInput.addEventListener('input', validatePhone);

// on submit
form.addEventListener('submit', function (e) {
  e.preventDefault();
  successMessage.textContent = '';

  const v1 = validateName();
  const v2 = validateEmail();
  const v3 = validatePassword();
  const v4 = validatePhone();

  if (v1 && v2 && v3 && v4) {
    successMessage.textContent = 'Form submitted successfully! 🎉';
    // optionally: reset the form after showing success
    // form.reset();
    // remove valid classes if you want: ...
  } else {
    // focus the first invalid input
    const firstInvalid = [nameInput, emailInput, passwordInput, phoneInput].find(el => el.classList.contains('invalid'));
    if (firstInvalid) firstInvalid.focus();
  }
});
