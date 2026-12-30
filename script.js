const form = document.querySelector('#inquiry-form');
const status = document.querySelector('#form-status');
document.querySelector('#year').textContent = new Date().getFullYear();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = '';
  status.className = '';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    status.className = 'success';
    status.textContent = 'Thank you—your inquiry has been sent. I’ll be in touch by email to discuss lessons.';
  } catch {
    status.className = 'error';
    status.textContent = 'Your inquiry could not be confirmed. Your details are still here. Please check your connection and try again. If you already received a confirmation from Formspree, you don’t need to resend.';
  } finally {
    button.disabled = false;
    button.textContent = 'Send lesson inquiry';
    status.focus();
  }
});
