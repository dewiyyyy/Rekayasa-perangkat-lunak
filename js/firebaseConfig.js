//Inisialisasi Firebase (compat)
const firebaseConfig = {
  apiKey: "AIzaSyDZLRrSVeO0vs5jT6A9_fnxCXKnklAvXr4",
  authDomain: "input-nilai-mahasiswa-72c00.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-72c00",
  storageBucket: "input-nilai-mahasiswa-72c00.firebasestorage.app",
  messagingSenderId: "356489499885",
  appId: "1:356489499885:web:42b512f1bcd28f361228e4",
  measurementId: "G-7PJD5DN4ZX"
};

if (!window.firebase.apps || window.firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

window.db = db;
