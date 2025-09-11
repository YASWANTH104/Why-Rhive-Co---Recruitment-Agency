// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAq2tyhf42VNOVoXEuAV8N4CtmjJAqSKeU",
  authDomain: "recruitment-f4cb0.firebaseapp.com",
  projectId: "recruitment-f4cb0",
  storageBucket: "recruitment-f4cb0.firebasestorage.app",
  messagingSenderId: "46764749814",
  appId: "1:46764749814:web:b84586d5466e8477640dd7",
  measurementId: "G-ND75N4P9CQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {app, auth, db};