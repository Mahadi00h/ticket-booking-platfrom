import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBP4L0EcFCnWd2bx-kj0YaKrcQ16KD5a2Q",
  authDomain: "onlineticketclient.firebaseapp.com",
  projectId: "onlineticketclient",
  storageBucket: "onlineticketclient.firebasestorage.app",
  messagingSenderId: "747582799612",
  appId: "1:747582799612:web:28dbe47b65cb7bef486179",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

export { app, auth };
export default app;
