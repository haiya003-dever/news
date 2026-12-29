import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDz93Ua2OIe7TZW7gDAVDWyxYm93JOTzlc",
  authDomain: "newsboard-40c6b.firebaseapp.com",
  projectId: "newsboard-40c6b",
  storageBucket: "newsboard-40c6b.firebasestorage.app",
  messagingSenderId: "908484197081",
  appId: "1:908484197081:web:1e6713fd1bf1888fb69cc8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
