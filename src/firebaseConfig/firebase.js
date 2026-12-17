import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC1WmkvzV0UGI58BNQQlL6gJwMsVDI4dN8",
  authDomain: "proyecto-alberto-10808.firebaseapp.com",
  projectId: "proyecto-alberto-10808",
  storageBucket: "proyecto-alberto-10808.firebasestorage.app",
  messagingSenderId: "1090363210486",
  appId: "1:1090363210486:web:887a6103104cbf723a0ad7",
};

const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);