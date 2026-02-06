import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > Your apps > Web app
const firebaseConfig = {
  apiKey: "AIzaSyAKshdSZ7v0ZhsZtJpPukwGjhs6iFwHckQ",
  authDomain: "hamlet-test2.firebaseapp.com",
  projectId: "hamlet-test2",
  storageBucket: "hamlet-test2.firebasestorage.app",
  messagingSenderId: "797234723647",
  appId: "1:797234723647:web:d81d425db79708bb46718a",
  measurementId: "G-W6ZZNZ8F89"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()
