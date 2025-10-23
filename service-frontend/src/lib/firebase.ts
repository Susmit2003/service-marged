import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { updateUserProfile } from './actions/user.actions';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
// Do not import firebase/messaging at module load time. Import it dynamically inside
// client-only functions so the server/SSR build won't attempt to run browser-only code.

export const initializeFirebaseMessaging = async () => {
  if (typeof window === 'undefined') return;

  try {
    const { getMessaging, getToken } = await import('firebase/messaging');

    const messaging = getMessaging(app);

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const currentToken = await getToken(messaging, {
        vapidKey: 'YOUR_VAPID_KEY_FROM_FIREBASE_SETTINGS', // Replace this!
      });
      if (currentToken) {
        await updateUserProfile({ fcmToken: currentToken });
      }
    }
  } catch (error) {
    console.error('An error occurred while retrieving FCM token.', error);
  }
};

// Returns a promise that resolves when a foreground message arrives.
export const onMessageListener = (): Promise<any> =>
  new Promise(async (resolve) => {
    if (typeof window === 'undefined') return;

    try {
      const { getMessaging, onMessage } = await import('firebase/messaging');
      const messaging = getMessaging(app);
      onMessage(messaging, (payload) => {
        resolve(payload);
      });
    } catch (err) {
      // If import fails or messaging isn't available, just ignore.
      console.error('Failed to attach onMessage listener', err);
    }
  });

export { db };