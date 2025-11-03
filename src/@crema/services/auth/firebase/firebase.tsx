import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  TwitterAuthProvider,
  updateProfile,
} from 'firebase/auth';
import { getMessaging } from 'firebase/messaging';

// Initialize Firebase
const firebaseConfig = {
  apiKey: 'AIzaSyBt6c_HCKJ5P2iCnz_LRzRPbkFug9Ji9X4',
  authDomain: 'vars-crm.firebaseapp.com',
  projectId: 'vars-crm',
  storageBucket: 'vars-crm.appspot.com',
  messagingSenderId: '246683617104',
  appId: '1:246683617104:web:b3982918714549bc1f0e55',
  measurementId: 'G-YR4YQNF3K4',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore();

// Messaging service

const googleAuthProvider = new GoogleAuthProvider();
const githubAuthProvider = new GithubAuthProvider();
const facebookAuthProvider = new FacebookAuthProvider();
const twitterAuthProvider = new TwitterAuthProvider();

export {
  db,
  auth,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  onAuthStateChanged,
  signOut,
  googleAuthProvider,
  githubAuthProvider,
  facebookAuthProvider,
  twitterAuthProvider,
};
