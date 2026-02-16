// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDzJhF9X9uC6lILFnVUEeKlf6PKRpKl0X4",
  authDomain: "fir-em-pass-project.firebaseapp.com",
  projectId: "fir-em-pass-project",
  storageBucket: "fir-em-pass-project.firebasestorage.app",
  messagingSenderId: "885927427856",
  appId: "1:885927427856:web:23b1f544e06217b78bef95"
};

// Initialize Firebase
// 
 const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);