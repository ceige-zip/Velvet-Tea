/* ==============================
   FIREBASE CONFIGURATION
   Paste YOUR values from Firebase Console:
   Project settings → General → Your apps → Web app → Config
================================ */

const firebaseConfig = {
  apiKey: "AIzaSyAxarPVcfsEUcGthgZ5wJxToGstgUC-j6E",
  authDomain: "velvet-tea-two.firebaseapp.com",
  projectId: "velvet-tea-two",
  storageBucket: "velvet-tea-two.firebasestorage.app",
  messagingSenderId: "418724659098",
  appId: "1:418724659098:web:52cb057100725f5c348423",
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();
