
// ========================================
// PICSORA + FIREBASE GOOGLE AUTH
// ========================================

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC42UQ4QzsVZvwDh-gmaWNT-qU55zRTpfM",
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
const db = getFirestore(app);

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const ADMIN_EMAIL = "mdwaseemracer@gmail.com";

// ========================================
// WEBSITE SETTINGS
// ========================================

const WHATSAPP_NUMBER = "8801333341777";

const message =
  "Hello Picsora! I'm interested in the 2027 personalized desk calendar.";

const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink) {
  whatsappLink.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ========================================
// ACCOUNT ELEMENTS
// ========================================

const loginButton = document.getElementById("google-login");
const logoutButton = document.getElementById("google-logout");
const accountStatus = document.getElementById("account-status");
const accountPhoto = document.getElementById("account-photo");

// ========================================
// GOOGLE LOGIN
// ========================================

if (loginButton) {
  loginButton.addEventListener("click", async () => {
    loginButton.disabled = true;

    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google login error:", error);
      alert("Google login failed: " + error.message);
    } finally {
      loginButton.disabled = false;
    }
  });
}

// ========================================
// GOOGLE LOGOUT
// ========================================

if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;

    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed: " + error.message);
    } finally {
      logoutButton.disabled = false;
    }
  });
}

// ========================================
// SAVE USER TO FIRESTORE
// ========================================

async function saveUserToFirestore(user) {
  const userRef = doc(db, "users", user.uid);
  const existingUser = await getDoc(userRef);

  const userData = {
    uid: user.uid,
    name: user.displayName || "",
    email: user.email || "",
    photoURL: user.photoURL || "",
    provider: "google",
    lastLoginAt: serverTimestamp()
  };

  if (!existingUser.exists()) {
    userData.createdAt = serverTimestamp();
  }

  await setDoc(userRef, userData, { merge: true });

  console.log("Picsora user saved:", user.uid);
}

// ========================================
// MONITOR AUTHENTICATION
// ========================================

onAuthStateChanged(auth, async (user) => {
  if (user) {
    if (loginButton) loginButton.hidden = true;
    if (logoutButton) logoutButton.hidden = false;

    if (accountPhoto) {
      accountPhoto.src = user.photoURL || "";
      accountPhoto.hidden = !user.photoURL;
    }

    if (accountStatus) {
      const isAdmin =
        user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

      accountStatus.textContent = isAdmin
        ? "Admin: " + user.email
        : "Welcome, " + (user.displayName || user.email);
    }

    try {
      await saveUserToFirestore(user);
    } catch (error) {
      console.error("Firestore user save error:", error);
      if (accountStatus) {
        accountStatus.textContent += " (profile save failed)";
      }
    }

  } else {
    if (loginButton) loginButton.hidden = false;
    if (logoutButton) logoutButton.hidden = true;

    if (accountPhoto) {
      accountPhoto.hidden = true;
      accountPhoto.removeAttribute("src");
    }

    if (accountStatus) {
      accountStatus.textContent = "Guest browsing";
    }
  }
});

console.log("Picsora Firebase initialized successfully.");
