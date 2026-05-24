(function () {
  const AUTH_PAGE = 'auth07.html';
  const LOADING_PAGE = 'loading.html';
  const LANDING_PAGE = 'landing.html';
  const SESSION_KEY = 'pitchiq_user';

  function pageName() {
    return (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  }

  function goTo(page) {
    window.location.href = page;
  }

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function initials(firstName, lastName, email) {
    const fromNames = `${(firstName || '').charAt(0)}${(lastName || '').charAt(0)}`.trim();
    const fromEmail = (email || '').charAt(0);
    return (fromNames || fromEmail || 'U').toUpperCase();
  }

  function saveUser(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    localStorage.setItem('pitchiq_avatar', user.avatar);
  }

  function showFieldError(input, message) {
    if (!input) return;
    input.setCustomValidity(message);
    input.reportValidity();
    window.setTimeout(() => input.setCustomValidity(''), 1200);
  }

  function routeFromIndex() {
    if (pageName() !== 'index.html') return;
    goTo(getUser() ? LANDING_PAGE : AUTH_PAGE);
  }

  function setupAuth() {
    if (pageName() !== AUTH_PAGE) return;

    const signupPanel = document.getElementById('signupPanel');
    const loginPanel = document.getElementById('loginPanel');
    const signupButton = signupPanel?.querySelector('.submit-btn');
    const loginButton = loginPanel?.querySelector('.submit-btn');
    const googleButtons = document.querySelectorAll('.google-btn');

    function continueToApp(user) {
      saveUser(user);
      goTo(LOADING_PAGE);
    }

    signupButton?.addEventListener('click', function () {
      const nameInputs = signupPanel.querySelectorAll('.name-row input');
      const firstName = nameInputs[0]?.value.trim() || '';
      const lastName = nameInputs[1]?.value.trim() || '';
      const emailInput = signupPanel.querySelector('input[type="email"]');
      const passwordInput = signupPanel.querySelector('input[type="password"]');
      const email = emailInput?.value.trim() || '';
      const password = passwordInput?.value.trim() || '';

      if (!emailInput?.checkValidity() || !email) {
        showFieldError(emailInput, 'Enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        showFieldError(passwordInput, 'Password must be at least 6 characters.');
        return;
      }

      continueToApp({
        firstName,
        lastName,
        email,
        avatar: initials(firstName, lastName, email),
        mode: 'signup',
        signedInAt: new Date().toISOString(),
      });
    });

    loginButton?.addEventListener('click', function () {
      const emailInput = loginPanel.querySelector('input[type="email"]');
      const passwordInput = loginPanel.querySelector('input[type="password"]');
      const email = emailInput?.value.trim() || '';
      const password = passwordInput?.value.trim() || '';

      if (!emailInput?.checkValidity() || !email) {
        showFieldError(emailInput, 'Enter a valid email address.');
        return;
      }
      if (!password) {
        showFieldError(passwordInput, 'Enter your password.');
        return;
      }

      continueToApp({
        email,
        avatar: initials('', '', email),
        mode: 'login',
        signedInAt: new Date().toISOString(),
      });
    });

    googleButtons.forEach((button) => {
      button.addEventListener('click', function () {
        continueToApp({
          firstName: 'Google',
          lastName: 'User',
          email: 'google.user@pitchiq.local',
          avatar: 'G',
          mode: 'google',
          signedInAt: new Date().toISOString(),
        });
      });
    });

    document.querySelector('.forgot a')?.addEventListener('click', function (event) {
      event.preventDefault();
      alert('Password reset is not connected yet. For now, sign in with any email and password.');
    });
  }

  function setupLoading() {
    if (pageName() !== LOADING_PAGE) return;
    window.setTimeout(() => goTo(LANDING_PAGE), 6500);
  }

  function setupLanding() {
    if (pageName() !== LANDING_PAGE) return;
    if (!getUser()) {
      goTo(AUTH_PAGE);
      return;
    }

    document.getElementById('navLogo')?.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('navAvatar')?.addEventListener('click', function () {
      if (!confirm('Sign out of PitchIQ?')) return;
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem('pitchiq_avatar');
      sessionStorage.removeItem('pitchiq_avatar');
      goTo(AUTH_PAGE);
    });

    document.querySelectorAll('.footer-strip-right a').forEach((link) => {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        alert(`${link.textContent.trim()} link is ready to connect.`);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    routeFromIndex();
    setupAuth();
    setupLoading();
    setupLanding();
  });
})();
