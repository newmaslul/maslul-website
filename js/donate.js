/* Donation page: the donate button opens only after the donor ticks the terms checkbox (terms, privacy, age 18+). */
(() => {
  const box = document.getElementById('donate-consent');
  if (!box) return;
  const msg = document.getElementById('donate-consent-msg');
  const buttons = document.querySelectorAll('[data-donate]');
  const sync = () => buttons.forEach(b => b.setAttribute('aria-disabled', String(!box.checked)));
  sync();
  box.addEventListener('change', () => { sync(); if (box.checked && msg) msg.hidden = true; });
  buttons.forEach(b => b.addEventListener('click', e => {
    if (box.checked) return;
    e.preventDefault();
    if (msg) msg.hidden = false;
    box.focus();
  }));
})();
