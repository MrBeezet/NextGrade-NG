import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { sendEmailVerification } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Protect dashboard
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
  else {
    // Show banner if email not verified
    const banner = document.getElementById('emailBanner');
    const text = document.getElementById('emailBannerText');
    const resendBtn = document.getElementById('resendFromDashboard');
    if (user && !user.emailVerified) {
      if (banner) banner.style.display = 'block';
      if (text) text.textContent = `Your email (${user.email}) is not verified. Please check your inbox.`;
      if (resendBtn) {
        // Replace any previous handler to avoid duplicates
        resendBtn.onclick = async () => {
          try {
            resendBtn.disabled = true;
            await sendEmailVerification(user);
            alert('Verification email resent — check your inbox.');
          } catch (err) {
            console.warn('Resend failed', err);
            alert('Could not resend verification email');
          } finally {
            resendBtn.disabled = false;
          }
        };
      }
    } else {
      if (banner) banner.style.display = 'none';
    }
  }
});

// Logout
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.href = "login.html";
  });
});
