/**
 * Validate an email address.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Toggle the mobile navigation menu.
 * Flips the aria-expanded attribute and toggles the "show" class on the nav element.
 * @param {HTMLElement} btn  - The hamburger button element.
 * @param {HTMLElement} nav  - The nav element to show/hide.
 */
function toggleMobileMenu(btn, nav) {
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('show');
}

/**
 * Set the text content of an element to the current year.
 * @param {HTMLElement} el
 */
function setFooterYear(el) {
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}

/**
 * Handle the signup form submission.
 * Validates the email, shows an error or success message, and resets the form on success.
 * @param {Event}       e          - The submit event.
 * @param {HTMLInputElement} emailInput - The email input element.
 * @param {HTMLElement} formMsg    - The element used to display feedback.
 * @param {HTMLFormElement} form   - The form element (used for reset).
 */
function handleSignupSubmit(e, emailInput, formMsg, form) {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (!isValidEmail(email)) {
    formMsg.textContent = 'Please enter a valid email address.';
    formMsg.style.color = '#ffb3b3';
    emailInput.focus();
    return;
  }

  formMsg.textContent = 'Thanks! Check your inbox for next steps.';
  formMsg.style.color = '#8ee49b';
  form.reset();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isValidEmail, toggleMobileMenu, setFooterYear, handleSignupSubmit };
}
