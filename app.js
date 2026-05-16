const form = document.querySelector('#onboardingForm');
const message = document.querySelector('#formMessage');
const progressBar = document.querySelector('#progressBar');
const progressText = document.querySelector('#progressText');
const submitButton = form.querySelector('.submit-btn');

const requiredFields = [
  'fullName',
  'contactNumber',
  'email',
  'city',
  'educationLevel',
  'query',
  'counsellingFor'
];

const fieldMessages = {
  fullName: 'Please enter your full name.',
  contactNumber: 'Enter a valid contact number.',
  email: 'Enter a valid email address.',
  city: 'Please enter your city.',
  educationLevel: 'Choose your education level.',
  query: 'Tell us a little more about your query.',
  counsellingFor: 'Choose who this is for.'
};

function getFieldContainer(name) {
  const element = form.elements[name];
  const node = element instanceof RadioNodeList ? element[0] : element;
  return node.closest('.field, .radio-field');
}

function setFieldError(name, error = '') {
  const container = getFieldContainer(name);
  const errorNode = container.querySelector('.error');
  container.classList.toggle('invalid', Boolean(error));
  if (errorNode) errorNode.textContent = error;
}

function isFilled(name) {
  const element = form.elements[name];

  if (element instanceof RadioNodeList) {
    return Boolean(element.value);
  }

  if (name === 'email') {
    return element.validity.valid && element.value.trim().length > 0;
  }

  if (name === 'contactNumber') {
    return /^\d{7,15}$/.test(element.value.trim());
  }

  if (name === 'query') {
    return element.value.trim().length >= 10;
  }

  return element.value.trim().length > 0 && element.validity.valid;
}

function updateProgress() {
  const complete = requiredFields.filter(isFilled).length;
  const percent = Math.round((complete / requiredFields.length) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}% complete`;
}

function validateForm() {
  let isValid = true;

  requiredFields.forEach((name) => {
    const valid = isFilled(name);
    setFieldError(name, valid ? '' : fieldMessages[name]);
    if (!valid) isValid = false;
  });

  return isValid;
}

function getPayload() {
  const data = new FormData(form);

  return {
    fullName: data.get('fullName'),
    countryCode: data.get('countryCode'),
    contactNumber: data.get('contactNumber'),
    email: data.get('email'),
    city: data.get('city'),
    educationLevel: data.get('educationLevel'),
    query: data.get('query'),
    counsellingFor: data.get('counsellingFor')
  };
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `form-message ${type}`;
}
