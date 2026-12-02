const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Public access keys are designed to be used in frontend forms.
// Restrict the key to your production domain in the Web3Forms dashboard when available.
const WEB3FORMS_ACCESS_KEY = 'fee6642a-b5e2-45d1-ab8c-5b63b2fba09f';

export class Web3FormsError extends Error {
  constructor(message, code = 'WEB3FORMS_ERROR') {
    super(message);
    this.name = 'Web3FormsError';
    this.code = code;
  }
}

export async function sendContactForm(form) {
  if (!(form instanceof HTMLFormElement)) {
    throw new Web3FormsError('Invalid form element.', 'INVALID_FORM');
  }

  // Honeypot: silently reject automated submissions that fill the hidden field.
  const honeypot = form.elements.namedItem('botcheck');
  if (honeypot?.checked || (honeypot?.value && String(honeypot.value).trim())) {
    throw new Web3FormsError('The submission could not be validated.', 'SPAM_DETECTED');
  }

  // hCaptcha must be completed before sending.
  const captchaResponse = form.querySelector('textarea[name="h-captcha-response"]')?.value;
  if (!captchaResponse) {
    throw new Web3FormsError('Please complete the captcha before sending.', 'CAPTCHA_REQUIRED');
  }

  const body = new FormData(form);
  body.set('access_key', WEB3FORMS_ACCESS_KEY);
  body.set('subject', 'New commission request');
  body.set('from_name', 'Artist Portfolio — Commission Form');

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      body,
      headers: { Accept: 'application/json' }
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Web3FormsError('The form service returned an unreadable response.', 'INVALID_RESPONSE');
    }

    if (response.status === 429) {
      throw new Web3FormsError('Too many requests. Please wait a moment and try again.', 'RATE_LIMIT');
    }
    if (!response.ok || !result.success) {
      throw new Web3FormsError(result.message || 'Your request could not be sent. Please try again.', 'SUBMISSION_FAILED');
    }
    return result;
  } catch (error) {
    if (error instanceof Web3FormsError) throw error;
    throw new Web3FormsError('A network error prevented the request. Check your connection and try again.', 'NETWORK_ERROR');
  }
}
