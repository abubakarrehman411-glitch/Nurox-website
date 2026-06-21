// Mobile menu toggle
const btn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');

if (btn && nav) {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show');
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple email validation + message
const form = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const formMsg = document.getElementById('formMsg');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = isValidEmail(email);

    if (!valid) {
      formMsg.textContent = 'Please enter a valid email address.';
      formMsg.style.color = '#ffb3b3';
      emailInput.focus();
      return;
    }
    // Simulate success (replace with your backend call)
    formMsg.textContent = 'Thanks! Check your inbox for next steps.';
    formMsg.style.color = '#8ee49b';
    form.reset();
  });
}
