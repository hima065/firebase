// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import{getAnalytics}from "https://www.gstatic.com/firebasejs/12.13.0/firebase-analytics.js"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAo3AgVg4p3En3A8imSB_RMzn56siJfwj0",
  authDomain: "login-de7d0.firebaseapp.com",
  projectId: "login-de7d0",
  storageBucket: "login-de7d0.firebasestorage.app",
  messagingSenderId: "489096356228",
  appId: "1:489096356228:web:8492f129ca8b75bc21fdd1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", () => {
  const submit = document.getElementById("submit");
  if (!submit) {
    console.error("Submit button not found: ensure the signup form includes id=\"submit\"");
    return;
  }

  submit.addEventListener("click", function (event) {
    event.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        alert("Account created successfully");
      })
      .catch((error) => {
        const errorMessage = error.message;
        alert(errorMessage);
      });
  });
});