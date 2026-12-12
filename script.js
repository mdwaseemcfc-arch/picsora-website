
// ========================================
// PICSORA WEBSITE + FIREBASE AUTHENTICATION
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC42UQ4qzsVZvwDh-gmaWNT-qU55zRTpfM",
  authDomain: "picsora-77828.firebaseapp.com",
  projectId: "picsora-77828",
  storageBucket: "picsora-77828.firebasestorage.app",
  messagingSenderId: "167168021193",
  appId: "1:167168021193:web:0096eb44a545a765def318",
  measurementId: "G-FS9EHPSLFD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Picsora Admin email
const ADMIN_EMAIL = "mdwaseemracer@gmail.com";

// ========================================
// WHATSAPP SETTINGS
// ========================================

const WHATSAPP_NUMBER = "8801333341777";

const message =
  "Hello Picsora! I'm interested in the 2027 personalized desk calendar.";

const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink) {
  whatsappLink.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ========================================
// GOOGLE LOGIN / LOGOUT
// ========================================

const loginButton = document.getElementById("google-login");
const logoutButton = document.getElementById("google-logout");
const accountStatus = document.getElementById("account-status");

// Google login
if (loginButton) {
  loginButton.addEventListener("click", async () => {
    loginButton.disabled = true;

    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google login error:", error);
      alert("Google login failed. Please try again.");
    } finally {
      loginButton.disabled = false;
    }
  });
}

// Google logout
if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed. Please try again.");
    }
  });
}

// Monitor login status
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (loginButton) loginButton.hidden = true;
    if (logoutButton) logoutButton.hidden = false;

    if (
      user.email &&
      user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
    ) {
      if (accountStatus) {
        accountStatus.textContent =
          "Admin account signed in: " + user.email;
      }
    } else {
      if (accountStatus) {
        accountStatus.textContent =
          "Customer: " + (user.displayName || user.email);
      }
    }
  } else {
    if (loginButton) loginButton.hidden = false;
    if (logoutButton) logoutButton.hidden = true;

    if (accountStatus) {
      accountStatus.textContent = "Guest browsing";
    }
  }
});
