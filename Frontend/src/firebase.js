// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: ,
//   authDomain: ,
//   projectId: "hoysala-2ee4f",
//   storageBucket: ,
//   messagingSenderId: ,
//   appId: "1:772176465122:web:a2d0f491769e322cb762bb",
//   measurementId: "G-YVZJB7RQ81"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {

  apiKey: "AIzaSyDm-PJ5Ne2I393o1vu8J7nwcjNSu9YrOss",

  authDomain: "hoysala-2ee4f.firebaseapp.com",

  projectId: "hoysala-2ee4f",

  storageBucket: "hoysala-2ee4f.firebasestorage.app",

  messagingSenderId: "772176465122",

  appId: "1:772176465122:web:a2d0f491769e322cb762bb"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();