import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAAQaqJRbjVBU2hPbq-vAwjQvEEDGhVoJo",
  authDomain: "blitzcard-383f6.firebaseapp.com",
  projectId: "blitzcard-383f6",
  storageBucket: "blitzcard-383f6.firebasestorage.app",
  messagingSenderId: "575898334617",
  appId: "1:575898334617:web:4ce285c09acd8fe968cf08"
};

const app = getApps().length === 0 ? initializeApp(FIREBASE_CONFIG) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider };
