// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
importScripts(
  'https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js',
);

// Initialize the Firebase app in the service worker
// "Default" Firebase configuration (prevents errors)
const defaultConfig = {
  apiKey: 'AIzaSyBt6c_HCKJ5P2iCnz_LRzRPbkFug9Ji9X4',
  authDomain: 'vars-crm.firebaseapp.com',
  projectId: 'vars-crm',
  storageBucket: 'vars-crm.appspot.com',
  messagingSenderId: '246683617104',
  appId: '1:246683617104:web:b3982918714549bc1f0e55',
  measurementId: 'G-YR4YQNF3K4',
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
// const messaging = firebase.messaging();

messaging.onBackgroundMessage(() => {});
