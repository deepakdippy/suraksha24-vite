import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBbY0DKwsIGCt2gyw38OlXzsTkepT3AQg0",
  authDomain: "suraksha24-v1.firebaseapp.com",
  projectId: "suraksha24-v1",
  storageBucket: "suraksha24-v1.firebasestorage.app",
  messagingSenderId: "891138976157",
  appId: "1:891138976157:web:91c3a414d21fbc7a4da774",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export default app;
