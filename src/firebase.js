import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAuZrkYqsehMF6ZozydxRGVwh5LJ1GQE5c",
  authDomain: "board-c5b77.firebaseapp.com",
  projectId: "board-c5b77",
  storageBucket: "board-c5b77.firebasestorage.app",
  messagingSenderId: "874086069292",
  appId: "1:874086069292:web:724562890e46866227cd89",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
