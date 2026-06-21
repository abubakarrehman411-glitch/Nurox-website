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

// Simple email validation + message (with rate-limiting)
const form = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const formMsg = document.getElementById('formMsg');

if (form) {
  let lastSubmit = 0;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Rate-limit: one submission per 3 seconds
    const now = Date.now();
    if (now - lastSubmit < 3000) {
      formMsg.textContent = 'Please wait a moment before trying again.';
      formMsg.style.color = '#ffb3b3';
      return;
    }
    lastSubmit = now;

    const email = emailInput.value.trim().slice(0, 254);
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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