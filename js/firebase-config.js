/**
 * NexusHR Global - Firebase Auth Configuration
 * 
 * Replace the configuration values below with your real project keys from the Firebase Console:
 * https://console.firebase.google.com/ -> Project Settings -> General -> Your apps -> Web app
 */

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

// Check if credentials have been replaced with real ones
const isConfigured = firebaseConfig.apiKey && 
                     firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" && 
                     !firebaseConfig.apiKey.includes("YOUR_");

let auth = null;
let isDemoMode = false;

// Initialize Firebase if configured, otherwise provide smooth Demo Authentication mode
if (isConfigured && typeof firebase !== 'undefined') {
  try {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    console.log("NexusHR: Connected to live Firebase Authentication service.");
  } catch (err) {
    console.warn("NexusHR: Firebase initialization error, switching to Demo Mode:", err);
    isDemoMode = true;
  }
} else {
  isDemoMode = true;
  console.info(
    "%cNexusHR Global: Running in Demo Auth Mode.\n" +
    "%cTo connect live Firebase:\n" +
    "1. Create a project at https://console.firebase.google.com\n" +
    "2. Enable Authentication -> Sign-in method -> Email/Password\n" +
    "3. Paste your credentials into js/firebase-config.js",
    "color: #1e3a8a; font-weight: bold; font-size: 13px;",
    "color: #64748b; font-size: 11px;"
  );
}

// Global state container
window.NexusAuth = {
  isConfigured,
  isDemoMode,
  auth
};
