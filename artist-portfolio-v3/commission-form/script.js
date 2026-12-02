import { mountHeader, mountFooter } from '../components/layout.js';
import { getJson } from '../services/api.js';
import { sendContactForm, Web3FormsError } from '../services/web3forms.service.js';

mountHeader('form');
mountFooter();

const services = await getJson('services.json');
const select = document.querySelector('#service');
services.filter(service => service.active).forEach(service => {
  select.add(new Option(`${service.name} · from $${service.price} ${service.currency}`, service.id));
});

const selected = new URLSearchParams(location.search).get('service');
if (selected) select.value = selected;

const form = document.querySelector('#commission-form');
const status = document.querySelector('#form-status');
const submitButton = document.querySelector('#submit-button');

function showStatus(message, type = 'error') {
  status.textContent = message;
  status.dataset.type = type;
  status.classList.remove('hidden');
}

function resetCaptcha() {
  // Web3Forms' hCaptcha client script exposes hcaptcha when the widget is ready.
  if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') {
    window.hcaptcha.reset();
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  status.classList.add('hidden');

  if (!form.reportValidity()) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';

  try {
    await sendContactForm(form);
    showStatus('Thank you! Your commission request has been sent successfully. I will contact you by email.', 'success');
    form.reset();
    if (selected) select.value = selected;
    resetCaptcha();
  } catch (error) {
    const message = error instanceof Web3FormsError
      ? error.message
      : 'Something went wrong while sending your request. Please try again.';
    showStatus(message, 'error');
    resetCaptcha();
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Send commission request ↗';
  }
});
