import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBXGvg7ZvofmWAA5IJMcWJfWhMa0iVvMZ4",
    authDomain: "lifesynctracker.firebaseapp.com",
    projectId: "lifesynctracker",
    storageBucket: "lifesynctracker.firebasestorage.app",
    messagingSenderId: "872626496636",
    appId: "1:872626496636:web:e8c09e8e1be75910fe95f9"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);