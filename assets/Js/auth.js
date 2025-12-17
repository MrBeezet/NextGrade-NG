import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendEmailVerification } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, serverTimestamp, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Registration form elements
const regForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const displayNameInput = document.getElementById("displayName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const registerBtn = document.getElementById('registerBtn');

// Login form elements
const loginForm = document.getElementById('loginForm');
const loginEmailInput = document.getElementById('loginEmail');
const loginPasswordInput = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');

function setFieldError(elId, message) {
  const el = document.getElementById(elId);
  if (el) el.textContent = message || '';
}

function setFieldIcon(iconId, status) {
  // status = 'success' | 'error' | ''
  const el = document.getElementById(iconId);
  if (!el) return;
  if (status === 'success') {
    el.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17l-5-5" stroke="#1e7e34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  } else if (status === 'error') {
    el.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6l12 12" stroke="crimson" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  } else {
    el.innerHTML = '';
  }
}

function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function showMessage(message, isError = false) {
  // Simple inline message instead of alert
  let el = document.getElementById('registerMessage');
  if (!el) {
    el = document.createElement('div');
    el.id = 'registerMessage';
    el.style.maxWidth = '400px';
    el.style.margin = '10px auto';
    el.style.textAlign = 'center';
    // Prefer inserting after the form on the current page (register or login)
    const targetForm = document.getElementById('registerForm') || document.getElementById('loginForm') || document.querySelector('form');
    (targetForm || document.body).insertAdjacentElement('afterend', el);
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('role', 'status');
  }
  el.textContent = message;
  el.style.color = isError ? 'crimson' : 'green';
  if (isError) { el.setAttribute('role', 'alert'); }
}

function setLoading(button, isLoading, text) {
  if (!button) return;
  const textEl = button.querySelector('span[id$="Text"]');
  const spinnerEl = button.querySelector('span[id$="Spinner"]');
  if (isLoading) {
    button.setAttribute('aria-busy', 'true');
    button.disabled = true;
    if (!button.dataset.orig && textEl) button.dataset.orig = textEl.textContent;
    if (textEl) textEl.textContent = text || 'Please wait...';
    if (spinnerEl) {
      spinnerEl.classList.remove('sr-only');
      spinnerEl.innerHTML = '<span class="spinner" aria-hidden="true"></span>';
    }
  } else {
    button.setAttribute('aria-busy', 'false');
    button.disabled = false;
    if (textEl && button.dataset.orig) textEl.textContent = button.dataset.orig;
    if (spinnerEl) {
      spinnerEl.classList.add('sr-only');
      spinnerEl.innerHTML = '';
    }
  }
}

if (regForm) {
  regForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Clear previous field errors
    setFieldError('fullNameError', '');
    setFieldError('displayNameError', '');
    setFieldError('emailError', '');
    setFieldError('passwordError', '');
    setFieldError('confirmPasswordError', '');

    const fullName = fullNameInput.value.trim();
    const displayName = displayNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Basic validation
    if (!fullName) {
      setFieldError('fullNameError', 'Full name is required');
      setFieldIcon('fullNameIcon', 'error');
      return;
    }
    else setFieldIcon('fullNameIcon', 'success');
    if (!email) {
      setFieldError('emailError', 'Email is required');
      setFieldIcon('emailIcon', 'error');
      return;
    }
    else if (!isValidEmail(email)) {
      setFieldError('emailError', 'Please enter a valid email');
      setFieldIcon('emailIcon', 'error');
      return;
    } else {
      setFieldIcon('emailIcon', 'success');
    }
    if (!password) {
      setFieldError('passwordError', 'Password is required');
      setFieldIcon('passwordIcon', 'error');
      return;
    }
    if (password !== confirmPassword) {
      setFieldError('confirmPasswordError', 'Passwords do not match');
      setFieldIcon('confirmPasswordIcon', 'error');
      setFieldIcon('passwordIcon', 'error');
      return;
    } else {
      setFieldIcon('confirmPasswordIcon', 'success');
    }
    if (password.length < 6) {
      setFieldError('passwordError', 'Password should be at least 6 characters');
      setFieldIcon('passwordIcon', 'error');
      return;
    }
    else setFieldIcon('passwordIcon', 'success');

    try {
      setLoading(registerBtn, true, 'Registering...');
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Set displayName on profile if present
      try {
        const nameToSet = displayName || fullName;
        if (nameToSet) await updateProfile(cred.user, { displayName: nameToSet });
      } catch (updErr) {
        console.warn('Could not set displayName on profile', updErr);
      }
      showMessage('Registration successful! Redirecting to dashboard...');

      // Send verification email (non-blocking)
      try {
        await sendEmailVerification(cred.user);
        // show a friendly note but don't block flow
        showMessage('Verification email sent — please check your inbox.');
      } catch (vErr) {
        console.warn('Could not send verification email:', vErr);
      }

      // Try to save a minimal user doc to Firestore (non-fatal)
      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          fullName,
          displayName: displayName || null,
          email: cred.user.email,
          createdAt: serverTimestamp()
        });
      } catch (dbErr) {
        // If Firestore not enabled or write fails, continue silently
        console.warn('Could not write user to Firestore:', dbErr);
      }

      // Redirect to dashboard
      setTimeout(() => {
        setLoading(registerBtn, false);
        window.location.href = 'dashboard.html';
      }, 900);

    } catch (err) {
      // Map some common errors to fields
      const msg = err.message || 'Registration failed';
      if (/email/i.test(msg)) setFieldError('emailError', msg);
      else setFieldError('passwordError', msg);
      showMessage(msg, true);
      setLoading(registerBtn, false);
    }
  });
}

// Login handling
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    setFieldError('loginEmailError', '');
    setFieldError('loginPasswordError', '');
    showMessage('');

    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value;

    if (!email) return setFieldError('loginEmailError', 'Email is required');
    if (!password) return setFieldError('loginPasswordError', 'Password is required');

    try {
      setLoading(loginBtn, true, 'Signing in...');
      const cred = await signInWithEmailAndPassword(auth, email, password);
      // If not verified, let dashboard show prompt; still redirect to dashboard
      window.location.href = 'dashboard.html';
    } catch (err) {
      const msg = err.message || 'Login failed';
      if (/user-not-found|no user/i.test(msg)) setFieldError('loginEmailError', msg);
      else setFieldError('loginPasswordError', msg);
      showMessage(msg, true);
      setLoading(loginBtn, false);
    }
  });
}

// small login input handlers to clear errors as user types
if (loginEmailInput) loginEmailInput.addEventListener('input', () => setFieldError('loginEmailError', ''));
if (loginPasswordInput) loginPasswordInput.addEventListener('input', () => setFieldError('loginPasswordError', ''));

// Live validation (show checkmarks as user types)
if (fullNameInput) {
  fullNameInput.addEventListener('input', () => {
    if (fullNameInput.value.trim()) setFieldIcon('fullNameIcon', 'success');
    else setFieldIcon('fullNameIcon', 'error');
  });
}
if (emailInput) {
  emailInput.addEventListener('input', () => {
    const v = emailInput.value.trim();
    if (!v) { setFieldIcon('emailIcon', ''); setFieldError('emailError',''); }
    else if (isValidEmail(v)) { setFieldIcon('emailIcon', 'success'); setFieldError('emailError',''); }
    else { setFieldIcon('emailIcon', 'error'); setFieldError('emailError','Please enter a valid email'); }
  });
}
if (passwordInput) {
  passwordInput.addEventListener('input', () => {
    const v = passwordInput.value;
    if (v.length >= 6) { setFieldIcon('passwordIcon', 'success'); setFieldError('passwordError',''); }
    else { setFieldIcon('passwordIcon', 'error'); }
  });
}
if (confirmPasswordInput) {
  confirmPasswordInput.addEventListener('input', () => {
    if (confirmPasswordInput.value === passwordInput.value && confirmPasswordInput.value.length) {
      setFieldIcon('confirmPasswordIcon', 'success'); setFieldError('confirmPasswordError','');
    } else {
      setFieldIcon('confirmPasswordIcon', 'error');
    }
  });
}
