const LOGIN_KEY = 'edusphereLoggedIn';

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  initContactForm();
  initLoginForm();
  initSignupForm();
  initLogoutButtons();
  updateNavState();
  initEnrollForm();
  renderDashboardEnrollment();
});

function highlightActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.navbar .nav-link');
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (path === '' && href.includes('index.html')) {
      link.classList.add('active');
    } else if (href.includes(path)) {
      link.classList.add('active');
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    const name = form.querySelector('#fullName')?.value?.trim() || 'there';
    alert(`Thanks ${name}, our advisors will reach out within one business day with placement-focused guidance.`);
    form.reset();
    form.classList.remove('was-validated');
  });
}

function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    const email = form.querySelector('#loginEmail')?.value || '';
    alert(`Welcome back${email ? `, ${email}` : ''}! Redirecting to your dashboard.`);
    setLoginState(true);
    updateNavState();
    window.location.href = 'dashboard.html';
  });
}

function initSignupForm() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const mobileInput = form.querySelector('#mobile');
    if (mobileInput) {
      const raw = (mobileInput.value || '').trim();
      mobileInput.value = raw;
      const mobileRegex = /^(\+91[-\s]?)?[6-9]\d{9}$/;
      if (!mobileRegex.test(raw)) {
        mobileInput.setCustomValidity('Enter a valid 10-digit Indian mobile number (e.g., 9876543210 or +91 9876543210).');
      } else {
        mobileInput.setCustomValidity('');
      }
    }

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    alert('Registration successful. Please login.');
    setLoginState(false);
    window.location.href = 'login.html';
  });
}

function initLogoutButtons() {
  const logoutButtons = document.querySelectorAll('.js-logout');
  logoutButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      clearLoginState();
      clearEnrollmentState();
      updateNavState();
      window.location.href = 'index.html';
    });
  });
}

function updateNavState() {
  const loggedIn = isLoggedIn();
  document.querySelectorAll('.auth-logged-in').forEach((el) => {
    el.classList.toggle('d-none', !loggedIn);
  });
  document.querySelectorAll('.auth-logged-out').forEach((el) => {
    el.classList.toggle('d-none', loggedIn);
  });
}

function setLoginState(isLoggedInFlag) {
  localStorage.setItem(LOGIN_KEY, isLoggedInFlag ? 'true' : 'false');
}

function clearLoginState() {
  localStorage.removeItem(LOGIN_KEY);
}

function isLoggedIn() {
  return localStorage.getItem(LOGIN_KEY) === 'true';
}

function initEnrollForm() {
  const form = document.getElementById('enrollForm');
  if (!form) return;

  if (!isLoggedIn()) {
    window.location.href = 'login.html?redirect=enroll.html';
    return;
  }

  const programSelect = document.getElementById('program');
  const params = new URLSearchParams(window.location.search);
  const prefill = params.get('program');
  if (prefill && programSelect) {
    const option = Array.from(programSelect.options).find(
      (opt) => opt.value.toLowerCase() === prefill.toLowerCase()
    );
    if (option) option.selected = true;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const mobileInput = form.querySelector('#mobile');
    if (mobileInput) {
      const raw = (mobileInput.value || '').trim();
      mobileInput.value = raw;
      const mobileRegex = /^(\+91[-\s]?)?[6-9]\d{9}$/;
      if (!mobileRegex.test(raw)) {
        mobileInput.setCustomValidity('Enter a valid 10-digit Indian mobile number (e.g., 9876543210 or +91 9876543210).');
      } else {
        mobileInput.setCustomValidity('');
      }
    }

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    const programName = programSelect?.value || '';
    if (programName) {
      setEnrollmentState(programName);
    }
    alert(`Enrollment confirmed for ${programName || 'your selected program'}. Redirecting to dashboard.`);
    window.location.href = 'dashboard.html';
  });
}

function renderDashboardEnrollment() {
  const enrolledSection = document.getElementById('enrolledState');
  const emptySection = document.getElementById('emptyState');
  const programLabel = document.getElementById('enrolledProgramName');

  const onDashboard = !!enrolledSection || !!emptySection;
  if (!onDashboard) return;

  if (!isLoggedIn()) {
    window.location.href = 'login.html?redirect=dashboard.html';
    return;
  }

  const programName = localStorage.getItem('enrolledProgram');
  if (programName) {
    if (programLabel) programLabel.textContent = programName;
    if (enrolledSection) enrolledSection.classList.remove('d-none');
    if (emptySection) emptySection.classList.add('d-none');
  } else {
    if (enrolledSection) enrolledSection.classList.add('d-none');
    if (emptySection) emptySection.classList.remove('d-none');
  }
}

function setEnrollmentState(programName) {
  localStorage.setItem('enrolledProgram', programName);
}

function clearEnrollmentState() {
  localStorage.removeItem('enrolledProgram');
}

