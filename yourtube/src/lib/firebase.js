import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { useUser } from "@/lib/AuthContext";

const firebaseConfig = {
  apiKey: "AIzaSyD2gCKCYFzIy2FXjzySRZu74nSmR1Enu60",
  authDomain: "yourtube-2be5f.firebaseapp.com",
  projectId: "yourtube-2be5f",
  storageBucket: "yourtube-2be5f.firebasestorage.app",
  messagingSenderId: "1064163059082",
  appId: "1:1064163059082:web:cff290bb5b812607ded473",
  measurementId: "G-7KBGMYXYXJ",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
