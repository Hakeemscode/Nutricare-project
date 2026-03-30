import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBbaZQ7ItIWTsqibaBQh5fUwtsoOg7SZdU",
  authDomain: "nutricare-858aa.firebaseapp.com",
  projectId: "nutricare-858aa",
  storageBucket: "nutricare-858aa.firebasestorage.app",
  messagingSenderId: "826425648194",
  appId: "1:826425648194:web:5b6b30e8109cbf70cdb9db"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);