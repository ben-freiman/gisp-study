// Firebase settings for cross-device sync.
// Paste the config object from: Firebase console → Project settings → General → Your apps → (web app) → SDK setup and configuration → "Config".
// These values are meant to be public. Your Firestore security rules (firestore.rules) are what protect your data.
// Leave this as null to run the quiz without sync.
window.FIREBASE_CONFIG = {

  apiKey: "AIzaSyDw2UIelNlGdKNwQCErSPdx5VgmgkQbfOU",

  authDomain: "gisp-study.firebaseapp.com",

  projectId: "gisp-study",

  storageBucket: "gisp-study.firebasestorage.app",

  messagingSenderId: "824063135298",

  appId: "1:824063135298:web:7443e7551504aae26667db"

}

/* Example — replace with your own values:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "gisp-study-xxxxx.firebaseapp.com",
  projectId: "gisp-study-xxxxx",
  storageBucket: "gisp-study-xxxxx.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456"
};
*/
