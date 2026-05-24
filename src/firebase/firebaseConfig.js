import { initializeApp } from "firebase/app";

import {
  getAuth,
} from "firebase/auth";

import {
  getFirestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB4XVV_hpICeSkxq6YQtas4NtYRpaYId2A",
  authDomain:
    "smart-grievance-portal.firebaseapp.com",
  projectId:
    "smart-grievance-portal",
  storageBucket:
    "smart-grievance-portal.firebasestorage.app",
  messagingSenderId:
    "900997388293",
  appId:
    "1:900997388293:web:53564d391b31572398246c",
};

const app =
  initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

export const db =
  getFirestore(app);