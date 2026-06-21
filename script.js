// ── Shared Utilities ──

/** Shorthand for getElementById */
function $(id) {
  return document.getElementById(id);
}

/** Validate an email address */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Display a status message with a given color */
function showFormMessage(el, text, color) {
  el.textContent = text;
  el.style.color = color;
}

// ── Mobile menu toggle ──
const menuBtn = $('mobileMenuBtn');
const nav = $('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show');
  });
}

// ── Footer year ──
$('year').textContent = new Date().getFullYear();

// ── Signup form ──
const form = $('signupForm');
const emailInput = $('email');
const formMsg = $('formMsg');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      showFormMessage(formMsg, 'Please enter a valid email address.', '#ffb3b3');
      emailInput.focus();
      return;
    }
    showFormMessage(formMsg, 'Thanks! Check your inbox for next steps.', '#8ee49b');
    form.reset();
  });
}