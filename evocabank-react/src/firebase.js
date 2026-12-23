import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDnu7JsStp08fSiG0Em9wBU2vrqZMRLilM",
  authDomain: "evocabank-5cd04.firebaseapp.com",
  projectId: "evocabank-5cd04",
  storageBucket: "evocabank-5cd04.firebasestorage.app",
  messagingSenderId: "439319748807",
  appId: "1:439319748807:web:56a3caebc8cce585b85ee2",
  measurementId: "G-6JF34MT2Y9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();