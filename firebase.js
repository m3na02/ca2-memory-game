// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD08dw8iqg3dM6ie2T7Ofj-76NxZEvZgm4",
  authDomain: "ca2-memory-game-1ec0a.firebaseapp.com",
  projectId: "ca2-memory-game-1ec0a",
  storageBucket: "ca2-memory-game-1ec0a.firebasestorage.app",
  messagingSenderId: "204463182229",
  appId: "1:204463182229:web:68286065e20b5e9872e69c",
  measurementId: "G-ST24K3JPQ9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);