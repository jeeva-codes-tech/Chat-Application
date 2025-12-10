// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from  'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAgkUhLPYlPGm2FWBbRmbPrYuaVxrak4a8",
  authDomain: "chat-application-14a59.firebaseapp.com",
  databaseURL: "https://chat-application-14a59-default-rtdb.firebaseio.com",
  projectId: "chat-application-14a59",
  storageBucket: "chat-application-14a59.firebasestorage.app",
  messagingSenderId: "15940003906",
  appId: "1:15940003906:web:f33129fadb6ad3e945a5db",
  measurementId: "G-ZNTDNCDE7W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db =getFirestore(app);
export const auth=getAuth(app);
export const provider=new GoogleAuthProvider();