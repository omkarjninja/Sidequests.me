// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBjoDOwtcI7woSVlNzO7iYQpM4TTWPDqdk",
  authDomain: "side-quests-8d323.firebaseapp.com",
  projectId: "side-quests-8d323",
  storageBucket: "side-quests-8d323.firebasestorage.app",
  messagingSenderId: "454584064372",
  appId: "1:454584064372:web:d98188f53ed915f75d7421",
  measurementId: "G-PXRKW26R0D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);