// backend-graphql/config/firebase-admin.js
import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const serviceAccount = {
  type: "service_account",
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
};

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  });
}

// 🔥 THIS LINE FIXES YOUR ERROR
admin.firestore().settings({
  ignoreUndefinedProperties: true,
});

export const auth = admin.auth();
export const firestore = admin.firestore();
export const storage = admin.storage();
export default admin;
