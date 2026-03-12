// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "getfood-food-delivery-app.firebaseapp.com",
  projectId: "getfood-food-delivery-app",
  storageBucket: "getfood-food-delivery-app.firebasestorage.app",
  messagingSenderId: "858264333252",
  appId: "1:858264333252:web:1e13d5fa7f1a751a799291"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {app,auth}