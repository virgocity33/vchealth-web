'use client';

/**
 * FIREBASE CONFIGURATION
 * 
 * After your website is live, you need to link it to your database:
 * 1. Go to the Firebase Console (console.firebase.google.com)
 * 2. Click the Gear Icon -> Project Settings.
 * 3. Find the "Your apps" section at the bottom.
 * 4. Copy the values into the spots below.
 */
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "vchealth-web.firebaseapp.com",
  projectId: "vchealth-web",
  storageBucket: "vchealth-web.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID_HERE",
  appId: "PASTE_APP_ID_HERE"
};
