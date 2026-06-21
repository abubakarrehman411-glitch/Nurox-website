/**
 * Integration tests for script.js
 *
 * These tests set up the DOM that script.js expects, then load the script
 * and verify that event listeners and initial state are wired correctly.
 */

function buildDOM() {
  document.body.innerHTML = `
    <header>
      <button id="mobileMenuBtn" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav id="nav">
        <a href="#features">Features</a>
      </nav>
    </header>
    <footer>
      <span id="year"></span>
    </footer>
    <form id="signupForm" novalidate>
      <input type="email" id="email" placeholder="you@example.com" required />
      <button type="submit">Get Access</button>
      <small id="formMsg" role="status"></small>
    </form>
  `;
}

beforeEach(() => {
  // Reset module registry so script.js runs fresh each time
  jest.resetModules();
  buildDOM();
});

afterEach(() => {
  document.body.innerHTML = '';
});

// ---------------------------------------------------------------------------
// Footer year
// ---------------------------------------------------------------------------
describe('script.js — footer year', () => {
  it('sets #year to current year on load', () => {
    require('../script');
    const yearEl = document.getElementById('year');
    expect(yearEl.textContent).toBe(String(new Date().getFullYear()));
  });
});

// ---------------------------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------------------------
describe('script.js — mobile menu', () => {
  it('toggles nav visibility on button click', () => {
    require('../script');
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');

    btn.click();
    expect(nav.classList.contains('show')).toBe(true);
    expect(btn.getAttribute('aria-expanded')).toBe('true');

    btn.click();
    expect(nav.classList.contains('show')).toBe(false);
    expect(btn.getAttribute('aria-expanded')).toBe('false');
  });
});

// ---------------------------------------------------------------------------
// Signup form
// ---------------------------------------------------------------------------
describe('script.js — signup form', () => {
  it('shows error on invalid email submission', () => {
    require('../script');
    const emailInput = document.getElementById('email');
    const form = document.getElementById('signupForm');
    const msg = document.getElementById('formMsg');

    emailInput.value = 'bad-email';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(msg.textContent).toBe('Please enter a valid email address.');
    expect(msg.style.color).toBe('rgb(255, 179, 179)');
  });

  it('shows success on valid email submission', () => {
    require('../script');
    const emailInput = document.getElementById('email');
    const form = document.getElementById('signupForm');
    const msg = document.getElementById('formMsg');

    emailInput.value = 'student@nurox.com';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(msg.textContent).toBe('Thanks! Check your inbox for next steps.');
    expect(msg.style.color).toBe('rgb(142, 228, 155)');
  });

  it('prevents default form submission behavior', () => {
    require('../script');
    const form = document.getElementById('signupForm');
    const emailInput = document.getElementById('email');
    emailInput.value = 'a@b.com';

    const event = new Event('submit', { bubbles: true, cancelable: true });
    const spy = jest.spyOn(event, 'preventDefault');
    form.dispatchEvent(event);

    expect(spy).toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// Graceful handling of missing elements
// ---------------------------------------------------------------------------
describe('script.js — missing elements', () => {
  it('does not throw when menu button is missing', () => {
    document.getElementById('mobileMenuBtn').remove();
    expect(() => require('../script')).not.toThrow();
  });

  it('does not throw when nav is missing', () => {
    document.getElementById('nav').remove();
    expect(() => require('../script')).not.toThrow();
  });

  it('does not throw when form is missing', () => {
    document.getElementById('signupForm').remove();
    expect(() => require('../script')).not.toThrow();
  });
});
