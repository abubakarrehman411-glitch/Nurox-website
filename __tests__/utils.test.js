const {
  isValidEmail,
  toggleMobileMenu,
  setFooterYear,
  handleSignupSubmit,
} = require('../utils');

// ---------------------------------------------------------------------------
// isValidEmail
// ---------------------------------------------------------------------------
describe('isValidEmail', () => {
  it('accepts a standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('accepts email with subdomain', () => {
    expect(isValidEmail('user@mail.example.co.uk')).toBe(true);
  });

  it('accepts email with dots in local part', () => {
    expect(isValidEmail('first.last@example.com')).toBe(true);
  });

  it('accepts email with plus alias', () => {
    expect(isValidEmail('user+tag@example.com')).toBe(true);
  });

  it('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('rejects string without @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  it('rejects string without domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('rejects string without local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects string with spaces', () => {
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  it('rejects string missing TLD', () => {
    expect(isValidEmail('user@example')).toBe(false);
  });

  it('rejects double @', () => {
    expect(isValidEmail('user@@example.com')).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// toggleMobileMenu
// ---------------------------------------------------------------------------
describe('toggleMobileMenu', () => {
  let btn;
  let nav;

  beforeEach(() => {
    btn = document.createElement('button');
    btn.setAttribute('aria-expanded', 'false');
    nav = document.createElement('nav');
  });

  it('expands menu on first toggle', () => {
    toggleMobileMenu(btn, nav);

    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('show')).toBe(true);
  });

  it('collapses menu on second toggle', () => {
    toggleMobileMenu(btn, nav);
    toggleMobileMenu(btn, nav);

    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('show')).toBe(false);
  });

  it('toggles multiple times correctly', () => {
    toggleMobileMenu(btn, nav); // open
    toggleMobileMenu(btn, nav); // close
    toggleMobileMenu(btn, nav); // open

    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('show')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// setFooterYear
// ---------------------------------------------------------------------------
describe('setFooterYear', () => {
  it('sets text content to current year', () => {
    const el = document.createElement('span');
    setFooterYear(el);

    expect(el.textContent).toBe(String(new Date().getFullYear()));
  });

  it('does nothing when element is null', () => {
    expect(() => setFooterYear(null)).not.toThrow();
  });

  it('does nothing when element is undefined', () => {
    expect(() => setFooterYear(undefined)).not.toThrow();
  });

  it('overwrites existing content', () => {
    const el = document.createElement('span');
    el.textContent = '1999';
    setFooterYear(el);

    expect(el.textContent).toBe(String(new Date().getFullYear()));
  });
});

// ---------------------------------------------------------------------------
// handleSignupSubmit
// ---------------------------------------------------------------------------
describe('handleSignupSubmit', () => {
  let emailInput;
  let formMsg;
  let form;
  let event;

  beforeEach(() => {
    emailInput = document.createElement('input');
    emailInput.type = 'email';

    formMsg = document.createElement('small');
    formMsg.style.color = '';
    formMsg.textContent = '';

    form = document.createElement('form');
    form.appendChild(emailInput);
    form.appendChild(formMsg);
    document.body.appendChild(form);

    event = { preventDefault: jest.fn() };
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('prevents default form submission', () => {
    emailInput.value = 'test@example.com';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(event.preventDefault).toHaveBeenCalled();
  });

  it('shows error for empty email', () => {
    emailInput.value = '';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(formMsg.textContent).toBe('Please enter a valid email address.');
    expect(formMsg.style.color).toBe('rgb(255, 179, 179)');
  });

  it('shows error for invalid email', () => {
    emailInput.value = 'not-an-email';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(formMsg.textContent).toBe('Please enter a valid email address.');
    expect(formMsg.style.color).toBe('rgb(255, 179, 179)');
  });

  it('shows error for email with spaces only', () => {
    emailInput.value = '   ';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(formMsg.textContent).toBe('Please enter a valid email address.');
  });

  it('focuses email input on validation error', () => {
    emailInput.value = 'bad';
    const focusSpy = jest.spyOn(emailInput, 'focus');
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(focusSpy).toHaveBeenCalled();
  });

  it('shows success message for valid email', () => {
    emailInput.value = 'user@example.com';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(formMsg.textContent).toBe('Thanks! Check your inbox for next steps.');
    expect(formMsg.style.color).toBe('rgb(142, 228, 155)');
  });

  it('resets form on valid submission', () => {
    emailInput.value = 'user@example.com';
    const resetSpy = jest.spyOn(form, 'reset');
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(resetSpy).toHaveBeenCalled();
  });

  it('trims whitespace before validating', () => {
    emailInput.value = '  user@example.com  ';
    handleSignupSubmit(event, emailInput, formMsg, form);

    expect(formMsg.textContent).toBe('Thanks! Check your inbox for next steps.');
  });
});
