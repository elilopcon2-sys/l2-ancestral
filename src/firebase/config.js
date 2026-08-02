import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBJeUXquu5tESB3Ejm3L0ImHe-tBY7ca5g",
  authDomain: "l2-ancestral-db.firebaseapp.com",
  projectId: "l2-ancestral-db",
  storageBucket: "l2-ancestral-db.firebasestorage.app",
  messagingSenderId: "491217085719",
  appId: "1:491217085719:web:866d98f00504f0d6fc8352"
};


const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)

export default app