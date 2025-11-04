//Inisialisasi Firebase (compat)
const firebaseConfig = {
  apiKey: "AIzaSyCQu5PGOsDc2IX_U138yYJ6V4z3pQiHUWE",
  authDomain: "project-root-e831b.firebaseapp.com",
  projectId: "project-root-e831b",
  storageBucket: "project-root-e831b.firebasestorage.app",
  messagingSenderId: "459837834907",
  appId: "1:459837834907:web:71cb814e0a9a4a43dca83e",
  measurementId: "G-H7ZFZSNZVV"
};

if (!window.firebase.apps || window.firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

window.db = db;
