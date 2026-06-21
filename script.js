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
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Simple email validation + message
const form = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const formMsg = document.getElementById('formMsg');

if (form && emailInput && formMsg) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      formMsg.textContent = 'Please enter a valid email address.';
      formMsg.style.color = '#ffb3b3';
      emailInput.focus();
      return;
    }

    try {
      // Replace with your backend call, e.g.:
      // const res = await fetch('/api/signup', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });
      // if (!res.ok) {
      //   throw new Error(`Server error: ${res.status}`);
      // }

      formMsg.textContent = 'Thanks! Check your inbox for next steps.';
      formMsg.style.color = '#8ee49b';
      form.reset();
    } catch (err) {
      formMsg.textContent = 'Something went wrong. Please try again.';
      formMsg.style.color = '#ffb3b3';
      console.error('Signup failed:', err);
    }
  });
}
