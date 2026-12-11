import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import App from './App'
import './index.css'

const firebaseConfig = {
  apiKey: "AIzaSyBtpNN8E0UPmserdtOYfo-tNnhqAG-6G9w",
  authDomain: "fancy-feast.firebaseapp.com",
  projectId: "fancy-feast",
  storageBucket: "fancy-feast.firebasestorage.app",
  messagingSenderId: "775458398592",
  appId: "1:775458398592:web:6cd1cabc96317e15e56165",
  measurementId: "G-HRSHNFW6H2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
