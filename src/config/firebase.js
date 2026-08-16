import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDsPDueaLC7FXKan4_ISz06wRft6mLu5V0",
  authDomain: "blog-app-48b4d.firebaseapp.com",
  projectId: "blog-app-48b4d",
  storageBucket: "blog-app-48b4d.firebasestorage.app",
  messagingSenderId: "69264705417",
  appId: "1:69264705417:web:8de61746725a0f2bbd0358",
  measurementId: "G-K5TX1ZNXX4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)

export default auth


