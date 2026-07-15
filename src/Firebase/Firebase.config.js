// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsBWy_pj8Fb8mFaDls3Zr6TzkXvVOAvz4",
  authDomain: "simple-login-auth-ce200.firebaseapp.com",
  projectId: "simple-login-auth-ce200",
  storageBucket: "simple-login-auth-ce200.firebasestorage.app",
  messagingSenderId: "801528444372",
  appId: "1:801528444372:web:288b1359e909538b481241"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);