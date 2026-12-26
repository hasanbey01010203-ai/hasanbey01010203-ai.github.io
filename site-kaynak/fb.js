// Firebase parçaları tek dosyada: site/fb.js bundan üretilir (OKU.md)
export { initializeApp, getApps } from 'firebase/app';
export { getAuth, connectAuthEmulator, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, sendPasswordResetEmail, deleteUser } from 'firebase/auth';
export { getFirestore, connectFirestoreEmulator, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection, query, where, orderBy, limit, onSnapshot, writeBatch, runTransaction, serverTimestamp, increment, Timestamp } from 'firebase/firestore';
