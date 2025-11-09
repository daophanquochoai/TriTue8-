// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// TODO: Replace with your Firebase project configuration
// Find this in Firebase Console → Project Settings → General → Your apps → SDK setup and configuration
const firebaseConfig = {
    apiKey: "AIzaSyAuFvyziSFCUIjAmRslnQaLivdqbk5_GTs",
    authDomain: "upedu2-5df07.firebaseapp.com",
    databaseURL: "https://upedu2-5df07-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "upedu2-5df07",
    storageBucket: "upedu2-5df07.firebasestorage.app",
    messagingSenderId: "53742923251",
    appId: "1:53742923251:web:c2fe2fe7b75e01f00af686",
    measurementId: "G-9YYL6N7RMD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;

