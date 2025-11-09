import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
const firebaseConfig = {
  apiKey: "AIzaSyDsR0dDsA2lEhuIUjM2PcRMDgHpLLBJS9A",
  authDomain: "subscriptions-d2e08.firebaseapp.com",
  projectId: "subscriptions-d2e08",
  storageBucket: "subscriptions-d2e08.firebasestorage.app",
  messagingSenderId: "703420261729",
  appId: "1:703420261729:web:4b1000e11095b8d0bb5120"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db