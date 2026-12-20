
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBFgMvCZfDRMb1wKp3yrWCq3gMVSISxNhI",
  authDomain: "fabrom-f54cc.firebaseapp.com",
  projectId: "fabrom-f54cc",
  storageBucket: "fabrom-f54cc.firebasestorage.app",
  messagingSenderId: "1074239769672",
  appId: "1:1074239769672:web:a633101ea709fc43619c7d",
  measurementId: "G-RQCL8FGRBM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;
