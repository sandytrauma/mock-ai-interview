// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import {getAuth} from "firebase/auth";

import { getFirestore } from "firebase/firestore";
import { get } from "http";
// import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD2r3OzZEZGGEIVPGR5S8DUt3JRFlnAOkg",
  authDomain: "mockaiprep.firebaseapp.com",
  projectId: "mockaiprep",
  storageBucket: "mockaiprep.firebasestorage.app",
  messagingSenderId: "165622103779",
  appId: "1:165622103779:web:933daf3362458b04198fd6",
  measurementId: "G-ZGJWJZJVYX"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
// const storage = getStorage(app);

export { app, auth, db };

