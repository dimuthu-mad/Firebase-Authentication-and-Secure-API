// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQecwSe7wZPHA4lkLsBURrb0WIFE5eenc",
  authDomain: "react-firebase-authentic-87133.firebaseapp.com",
  projectId: "react-firebase-authentic-87133",
  storageBucket: "react-firebase-authentic-87133.firebasestorage.app",
  messagingSenderId: "86960254878",
  appId: "1:86960254878:web:75a967a54e325d76d4708f",
  measurementId: "G-SG521QEBSZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
