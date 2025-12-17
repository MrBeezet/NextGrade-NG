import { auth, db } from './firebase.js';
import { onAuthStateChanged, updateProfile, sendEmailVerification } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { doc, getDoc, updateDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

const form = document.getElementById('profileForm');
const fullNameInput = document.getElementById('profileFullName');
const displayNameInput = document.getElementById('profileDisplayName');
const emailInput = document.getElementById('profileEmail');
const emailInfo = document.getElementById('profileEmailInfo');
const saveBtn = document.getElementById('saveProfileBtn');
const resendBtn = document.getElementById('resendVerifyBtn');

function setLoading(button, isLoading, text) {
  if (!button) return;
  const textEl = button.querySelector('span[id$="Text"]');
  const spinnerEl = button.querySelector('span[id$="Spinner"]');
  if (isLoading) {
    button.setAttribute('aria-busy', 'true');
    button.disabled = true;
    if (textEl) textEl.textContent = text || 'Please wait...';
    if (spinnerEl) { spinnerEl.classList.remove('sr-only'); spinnerEl.innerHTML = '<span class="spinner" aria-hidden="true"></span>'; }
  } else {
    button.setAttribute('aria-busy', 'false');
    button.disabled = false;
    if (textEl && button.dataset.orig) textEl.textContent = button.dataset.orig;
    if (spinnerEl) { spinnerEl.classList.add('sr-only'); spinnerEl.innerHTML = ''; }
  }
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  emailInput.value = user.email;
  emailInfo.textContent = user.emailVerified ? 'Email verified' : 'Email not verified';

  // load Firestore user doc
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const data = snap.data();
      fullNameInput.value = data.fullName || '';
      displayNameInput.value = data.displayName || '';
    }
  } catch (err) {
    console.warn('Could not fetch user doc:', err);
  }
});

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setLoading(saveBtn, true, 'Saving...');
    try {
      // update profile displayName
      const displayName = displayNameInput.value.trim() || fullNameInput.value.trim();
      await updateProfile(auth.currentUser, { displayName });
      // update Firestore
      try {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), {
          fullName: fullNameInput.value.trim(),
          displayName: displayName || null,
          updatedAt: serverTimestamp()
        });
      } catch (upErr) {
        // If the user doc doesn't exist yet, set it instead
        try {
          await setDoc(doc(db, 'users', auth.currentUser.uid), {
            fullName: fullNameInput.value.trim(),
            displayName: displayName || null,
            email: auth.currentUser.email,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        } catch (setErr) {
          console.warn('Could not update or create user doc:', setErr);
        }
      }
      setLoading(saveBtn, false);
      alert('Profile updated');
    } catch (err) {
      console.error(err);
      setLoading(saveBtn, false);
      alert('Could not update profile');
    }
  });
}

if (resendBtn) {
  resendBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      alert('Verification email resent — check your inbox');
    } catch (err) {
      console.warn('Could not resend verification email:', err);
      alert('Could not send verification email');
    }
  });
}
