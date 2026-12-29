import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore, type Firestore } from 'firebase/firestore';
import appletConfig from '../../firebase-applet-config.json';

interface FirebaseRuntimeConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  firestoreDatabaseId?: string;
}

const env = import.meta.env;

const runtimeConfig: FirebaseRuntimeConfig = {
  apiKey: (env.VITE_FIREBASE_API_KEY as string | undefined) || appletConfig.apiKey || '',
  authDomain: (env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) || appletConfig.authDomain || '',
  projectId: (env.VITE_FIREBASE_PROJECT_ID as string | undefined) || appletConfig.projectId || '',
  storageBucket:
    (env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined) || appletConfig.storageBucket || '',
  messagingSenderId:
    (env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined) ||
    appletConfig.messagingSenderId ||
    '',
  appId: (env.VITE_FIREBASE_APP_ID as string | undefined) || appletConfig.appId || '',
  firestoreDatabaseId:
    (env.VITE_FIREBASE_DATABASE_ID as string | undefined) ||
    appletConfig.firestoreDatabaseId ||
    '(default)',
};

export const REQUIRED_FIREBASE_ENV_VARS = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
] as const;

export const isFirebaseConfigured = Boolean(
  runtimeConfig.apiKey &&
    runtimeConfig.authDomain &&
    runtimeConfig.projectId &&
    runtimeConfig.appId &&
    runtimeConfig.projectId !== 'remixed-project-id'
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApp() : initializeApp(runtimeConfig);
  auth = getAuth(app);
  // CRITICAL: pass explicit firestoreDatabaseId from config (never rely on default)
  db = runtimeConfig.firestoreDatabaseId && runtimeConfig.firestoreDatabaseId !== '(default)'
    ? getFirestore(app, runtimeConfig.firestoreDatabaseId)
    : getFirestore(app);
}

export async function testFirestoreConnection(): Promise<void> {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export { app, auth, db, runtimeConfig };
