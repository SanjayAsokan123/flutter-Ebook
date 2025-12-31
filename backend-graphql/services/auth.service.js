import admin from "../config/admin.js";

export async function verifyFirebaseToken(token) {
  if (!token) return null;

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    return decoded;
  } catch (err) {
    console.error("Firebase token invalid:", err.message);
    return null;
  }
}
