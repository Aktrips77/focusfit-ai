import { initializeApp } from "firebase/app"

import { getAuth } from "firebase/auth"

import { getFirestore } from "firebase/firestore"

const firebaseConfig = {

  apiKey: "AIzaSyACHswbIIkMqTZ36PDRkyGfmCqsBM-JxJ8",

  authDomain: "focusfit-c3d6d.firebaseapp.com",

  projectId: "focusfit-c3d6d",

  storageBucket: "focusfit-c3d6d.firebasestorage.app",

  messagingSenderId: "966725749054",

  appId: "1:966725749054:web:7861e0c6f99d6b8a02846f"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const db = getFirestore(app)