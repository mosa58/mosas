import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCb7s8yFsLbSuIpPX_AW2tVe6e2wPM1xY8",
  authDomain: "lisaaa-4197d.firebaseapp.com",
  projectId: "lisaaa-4197d",
  storageBucket: "lisaaa-4197d.firebasestorage.app",
  messagingSenderId: "382712456773",
  appId: "1:382712456773:web:c5c52fbcade51676c7e52c",
  measurementId: "G-VJR47N775Z"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export default db;