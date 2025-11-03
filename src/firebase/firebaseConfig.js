import { initializeApp } from 'firebase/app';
import { getMessaging, isSupported } from 'firebase/messaging';

//Firebase Config values imported from .env file
const firebaseConfig = {
  apiKey: 'AIzaSyBt6c_HCKJ5P2iCnz_LRzRPbkFug9Ji9X4',
  authDomain: 'vars-crm.firebaseapp.com',
  projectId: 'vars-crm',
  storageBucket: 'vars-crm.appspot.com',
  messagingSenderId: '246683617104',
  appId: '1:246683617104:web:b3982918714549bc1f0e55',
  measurementId: 'G-YR4YQNF3K4',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let service = null;
const isSupportedBrowser = await isSupported();
if (!isSupportedBrowser) {
  service = null;
} else {
  // Get messaging service
  service = getMessaging(app);
}
// Messaging service
export const messaging = service;
