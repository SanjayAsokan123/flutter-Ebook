// backend-graphql/middleware/auth.js
import { auth } from '../config/firebase-admin.js';

export const authMiddleware = async (req) => {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { user: null };
    }

    const token = authHeader.substring(7);
    const decodedToken = await auth.verifyIdToken(token);
    
    return {
      user: {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || decodedToken.email?.split('@')[0],
      },
    };
  } catch (error) {
    console.error('Auth error:', error.message);
    return { user: null };
  }
};