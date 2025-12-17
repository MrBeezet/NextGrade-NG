// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCrrPEWLvFb8lgX7SsnhErk3TOITOk9xkY",
  authDomain: "nextgrade-ng.firebaseapp.com",
  projectId: "nextgrade-ng",
  storageBucket: "nextgrade-ng.firebasestorage.app",
  messagingSenderId: "420555692092",
  appId: "1:420555692092:web:68df0d6fd7fd4c1f788b39",
  measurementId: "G-W70242R48T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Export auth and firestore instances for other modules to use
export const auth = getAuth(app);
export const db = getFirestore(app);
