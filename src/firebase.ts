// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuFvyziSFCUIjAmRslnQaLivdqbk5_GTs",
  authDomain: "upedu2-5df07.firebaseapp.com",
  databaseURL: "https://upedu2-5df07-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "upedu2-5df07",
  storageBucket: "upedu2-5df07.appspot.com",
  messagingSenderId: "53742923251",
  appId: "1:53742923251:web:0054789e14133ca10af686",
  measurementId: "G-299NZKJC76"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
