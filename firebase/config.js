// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyArmSDo7RJDgs3IZc4aA1suZaLpgQfA1co",
  authDomain: "ifes-7f219.firebaseapp.com",
  projectId: "ifes-7f219",
  storageBucket: "ifes-7f219.firebasestorage.app",
  messagingSenderId: "99661180157",
  appId: "1:99661180157:web:d13898c59d18f8df6d6294",
  measurementId: "G-0YG4VGN4L3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
export const auth = getAuth(app);
export const db= getFirestore(app);
