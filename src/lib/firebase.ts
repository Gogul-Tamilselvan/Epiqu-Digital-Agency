// Firebase configuration
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAKRNkjJ1A8Tseo7rtLyBDYqZiYI4a4XYQ",
  authDomain: "epiqdigitalservice.firebaseapp.com",
  projectId: "epiqdigitalservice",
  storageBucket: "epiqdigitalservice.firebasestorage.app",
  messagingSenderId: "630547564218",
  appId: "1:630547564218:web:cdcc4145a5496dea562483"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
