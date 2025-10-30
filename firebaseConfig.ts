// firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   databaseURL: "https://todo-app-f0b5c-default-rtdb.firebaseio.com/", // very important for Realtime DB
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_STORAGE_BUCKET",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "YOUR_APP_ID"
// };

const firebaseConfig = {
  apiKey: "AIzaSyAevU-J2dtV4IdcChc0s2fj1_8dRQFSD7o",
  authDomain: "todo-app-f0b5c.firebaseapp.com",
  databaseURL: "https://todo-app-f0b5c-default-rtdb.firebaseio.com/",
  projectId: "todo-app-f0b5c",
  storageBucket: "todo-app-f0b5c.firebasestorage.app",
  messagingSenderId: "811883040613",
  appId: "1:811883040613:web:fa960a57bbb92f31fbdb8c",
  measurementId: "G-1CMYZ2X5K7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Realtime Database
export const db = getDatabase(app);

export const auth = getAuth(app);
