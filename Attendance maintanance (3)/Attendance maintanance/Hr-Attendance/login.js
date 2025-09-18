// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAl8JjUTP50M7vP0tSvDvgsv5MnJiQrgb0",
  authDomain: "attendance-tracker-a6039.firebaseapp.com",
  projectId: "attendance-tracker-a6039",
  storageBucket: "attendance-tracker-a6039.firebasestorage.app",
  messagingSenderId: "524847033074",
  appId: "1:524847033074:web:c57bf80144e86a3c49be6b",
  measurementId: "G-M3LNC1BDP3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = event.target.username.value;
    const password = event.target.password.value;
    const errorMessage = document.getElementById('error-message');

    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            // Redirect all successful logins to coimbatore.html
            window.location.href = `Hr-Attendance/coimbatore.html`;
        })
        .catch((error) => {
            errorMessage.textContent = error.message;
        });
});