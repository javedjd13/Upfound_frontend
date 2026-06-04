import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWYUPSc1T77QkALR3J1EpKwRbqChvNQbs",
  authDomain: "hirers-6a3dd.firebaseapp.com",
  projectId: "hirers-6a3dd",
  storageBucket: "hirers-6a3dd.appspot.com",
  messagingSenderId: "333549452892",
  appId: "1:333549452892:web:36291b12c7693a6e7d7099",
  measurementId: "G-HK20F8MLJY",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const messaging = getMessaging(app);

// Request Notification Permission
const requestPermission = async () => {
  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      const notify_token = await getToken(messaging, {
        vapidKey:
          "BDaxupM6ansDWjTwp-ZrmoWHLriXtrFTrn7Ng3CPHLot7v5_b4n__wsq8A8saOUO0B9Q-pBtJqcHWnQr-64pNVI",
      });
      if (notify_token) {
        console.log(notify_token);
        return notify_token;
      } else {
        console.log("No token found.");
      }
    } else {
      console.log("Notification permission denied.");
    }
  } catch (error) {
    console.error("getting permission:", error);
  }
};

const onMessageListener = () =>
  new Promise((resolve, reject) => {
    try {
      onMessage(messaging, (payload) => {
        resolve(payload);
      });
    } catch (error) {
      reject(error);
    }
  });

const googleProvider = new GoogleAuthProvider();

export {
  auth,
  messaging,
  requestPermission,
  googleProvider,
  onMessageListener,
};
