const form       = document.getElementById('validationForm');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const nameError  = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const successMsg = document.getElementById('successMsg');

function setValid(input, errorSpan) {
  input.classList.remove('invalid');
  input.classList.add('valid');
  errorSpan.textContent = '';
}

function setInvalid(input, errorSpan, message) {
  input.classList.remove('valid');
  input.classList.add('invalid');
  errorSpan.textContent = message;
}

function resetField(input, errorSpan) {
  input.classList.remove('valid', 'invalid');
  errorSpan.textContent = '';
}

function validateName() {
    const val = nameInput.value.trim();
    if (validator.isEmpty(val)) {
        setInvalid(nameInput, nameError, 'Full name is required.');
        return false;
    } else if (val.length < 2) {
        setInvalid(nameInput, nameError, 'Name must be at least 2 characters.');
        return false;
    } else if (!/^[A-Za-z\s\-'.]+$/.test(val)) {
        setInvalid(nameInput, nameError, 'Name can only contain letters and spaces.');
        return false;
    }
    setValid(nameInput, nameError);
    return true;
}

function validateEmail() {
    const val = emailInput.value.trim();
    if (validator.isEmpty(val)) {
        setInvalid(emailInput, emailError, 'Email address is required.');
        return false;
    }else if (!validator.isEmail(val)) {
        setInvalid(emailInput, emailError, 'Enter a valid email (e.g. user@domain.com).');
        return false;
    }
    setValid(emailInput, emailError);
    return true;
}

function validatePhone() {
    const val = phoneInput.value.trim();
    if (validator.isEmpty(val)) {
        setInvalid(phoneInput, phoneError, 'Phone number is required.');
        return false;
    } 
    else if (!validator.isMobilePhone(val, 'any', { strictMode: false })) {
        setInvalid(phoneInput, phoneError, 'Enter a valid phone number (e.g. +91 9876543210).');
        return false;
    }
    setValid(phoneInput, phoneError);
    return true;
}

nameInput.addEventListener('blur',  validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);

[nameInput, emailInput, phoneInput].forEach(function(inp) {
  inp.addEventListener('input', function() {
    successMsg.classList.remove('show');
    if (inp.classList.contains('invalid')) {
      resetField(inp, document.getElementById(inp.id + 'Error'));
    }
  });
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const isNameValid  = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();

    if (isNameValid && isEmailValid && isPhoneValid) {
        successMsg.classList.add('show');
        setTimeout(function() {
        form.reset();
        [nameInput, emailInput, phoneInput].forEach(function(inp) {
            inp.classList.remove('valid', 'invalid');
        });
        successMsg.classList.remove('show');
        }, 3000);
    } 
    else {
        successMsg.classList.remove('show');
        const firstInvalid = form.querySelector('input.invalid');
        if (firstInvalid) firstInvalid.focus();
    }
});