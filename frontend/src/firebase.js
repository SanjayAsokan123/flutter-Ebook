import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD...", // Replace with your actual API key
  authDomain: "flutertest-a98bc.firebaseapp.com",
  projectId: "flutertest-a98bc",
  storageBucket: "flutertest-a98bc.appspot.com",
  messagingSenderId: "123456789", // Replace with actual
  appId: "1:123456789:web:abcdef", // Replace with actual
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
