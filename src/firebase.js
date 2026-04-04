/* eslint-disable prettier/prettier */
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfC0G97HY3keNYu9snBYN9cxY7VAuILwE",
  authDomain: "azure-analytics-dashboard.firebaseapp.com",
  projectId: "azure-analytics-dashboard",
  storageBucket: "azure-analytics-dashboard.firebasestorage.app",
  messagingSenderId: "519617226591",
  appId: "1:519617226591:web:e000ea65ede7b2a9aaf8ea",
  measurementId: "G-G2D5XS4DSF"
};

// 🔥 IMPORTANT PART
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// 🔐 AUTH EXPORT (THIS WAS MISSING ❗)
export const auth = getAuth(app);
