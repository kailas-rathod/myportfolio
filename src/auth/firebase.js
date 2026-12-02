const firebase = window.firebase;

if (!firebase) {
  throw new Error("Firebase SDK failed to load. Check the Firebase scripts in public/index.html.");
}

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);

const app = hasFirebaseConfig
  ? (firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig))
  : null;

export const auth = app ? app.auth() : null;
export const isFirebaseConfigured = Boolean(auth);
export default firebase;
