import { auth, db } from "./firebase.js";

import { createUserWithEmailAndPassword } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { doc, setDoc } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.getElementById("registerForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;
const confirmPassword = document.getElementById("confirmPassword").value;
const errorMsg = document.getElementById("errorMsg");

if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match";
    return;
} else {
    errorMsg.textContent = "";
}


try {

const userCredential =
await createUserWithEmailAndPassword(auth, email, password);

const user = userCredential.user;

// save user info in database
await setDoc(doc(db, "users", user.uid), {
name: name,
email: email
});

alert("Account Created Successfully");

//window.location = "login.html";

}

catch(error){
alert(error.message);
}

});