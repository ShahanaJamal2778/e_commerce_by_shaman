// firebase.jsx
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCbqct4LYmcVUk9je2eeRBGZlMyyjkohWI",
  authDomain: "jamal-4dd32.firebaseapp.com",
  projectId: "jamal-4dd32",
  storageBucket: "jamal-4dd32.firebasestorage.app",
  messagingSenderId: "517905611084",
  appId: "1:517905611084:web:cbc0f07a2f4302fe3cb7e9",
  measurementId: "G-6VRQSPPQFN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ Export so other files can use it
export { app, auth };
