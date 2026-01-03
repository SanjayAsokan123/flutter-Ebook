// backend-graphql/resolvers/User.resolver.js
import User from '../models/User.js';
import Document from '../models/Document.js';
import Certificate from '../models/Certificate.js';
import { firestore } from '../config/firebase-admin.js';

export default {
  Query: {
    myProfile: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized: Please login to access your profile');
      }

      const user = await User.findOne({ email: context.user.email })
        .populate('documents')
        .populate('certificates');

      if (!user) {
        throw new Error('User not found. Please complete your registration.');
      }

      return user;
    },

    getUser: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return User.findById(id)
        .populate('documents')
        .populate('certificates');
    },

    getUserByEmail: async (_, { email }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (currentUser.email !== email && !currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied');
      }

      return User.findOne({ email })
        .populate('documents')
        .populate('certificates');
    },

    getAllUsers: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return User.find()
        .populate('documents')
        .populate('certificates')
        .sort({ createdAt: -1 });
    },

    getUsersByRole: async (_, { role }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return User.find({ role })
        .populate('documents')
        .populate('certificates')
        .sort({ createdAt: -1 });
    },
  },

  Mutation: {
    registerUser: async (_, { input }) => {
      try {
        // Check if user already exists
  const existingUser = await User.findOne({
  $or: [
    { email: input.email },
    { firebaseUid: input.firebaseUID }
  ]
});

if (existingUser) {
  throw new Error('User already exists with this email or Firebase UID');
}

const user = new User({
  name: input.name,
  email: input.email,
  phone: input.phone,
  role: input.role,
  specialization: input.specialization,
  photoURL: input.photoURL,
  firebaseUid: input.firebaseUID, // 👈 explicit mapping
  lastUpdated: new Date(),
});


        await user.save();

        // Also create user in Firestore for real-time sync
        if (input.firebaseUID) {
          await firestore.collection('users').doc(input.firebaseUID).set(
  {
    name: input.name,
    email: input.email,
    phone: input.phone,
    role: input.role,
    specialization: input.specialization,
    photoURL: input.photoURL,
    createdAt: new Date().toISOString(),
  },
  { merge: true }
);

        }

        return user;
      } catch (error) {
        console.error('Registration error:', error);
        throw new Error(`Registration failed: ${error.message}`);
      }
    },

    updateProfile: async (_, { input }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      // Update user fields
      Object.keys(input).forEach(key => {
        if (input[key] !== undefined) {
          user[key] = input[key];
        }
      });

      user.lastUpdated = new Date();
      await user.save();

      // Sync with Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).update({
          ...input,
          lastUpdated: new Date().toISOString(),
        });
      }

      return user.populate(['documents', 'certificates']);
    },

    updateSpecialization: async (_, { specialization }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOneAndUpdate(
        { email: context.user.email },
        { 
          specialization,
          lastUpdated: new Date()
        },
        { new: true }
      ).populate(['documents', 'certificates']);

      if (!user) {
        throw new Error('User not found');
      }

      // Sync with Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).update({
          specialization,
          lastUpdated: new Date().toISOString(),
        });
      }

      return user;
    },

    updateProfilePhoto: async (_, { photoURL }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOneAndUpdate(
        { email: context.user.email },
        { 
          photoURL,
          lastUpdated: new Date()
        },
        { new: true }
      ).populate(['documents', 'certificates']);

      if (!user) {
        throw new Error('User not found');
      }

      // Sync with Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).update({
          photoURL,
          lastUpdated: new Date().toISOString(),
        });
      }

      return user;
    },

    updateFCMToken: async (_, { token }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOneAndUpdate(
        { email: context.user.email },
        { 
          fcmToken: token,
          lastUpdated: new Date()
        },
        { new: true }
      ).populate(['documents', 'certificates']);

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    },

    syncWithFirebase: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      if (!user.firebaseUID) {
        throw new Error('Firebase UID not found for user');
      }

      // Get data from Firestore
      const firestoreDoc = await firestore.collection('users').doc(user.firebaseUID).get();
      if (!firestoreDoc.exists) {
        throw new Error('User not found in Firestore');
      }

      const firestoreData = firestoreDoc.data();

      // Update MongoDB with Firestore data
      Object.keys(firestoreData).forEach(key => {
        if (key !== 'createdAt' && key !== 'lastUpdated') {
          user[key] = firestoreData[key];
        }
      });

      user.lastUpdated = new Date();
      await user.save();

      return user.populate(['documents', 'certificates']);
    },

    deleteUser: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      const user = await User.findById(id);
      if (!user) {
        throw new Error('User not found');
      }

      // Delete associated documents
      await Document.deleteMany({ user: user._id });
      
      // Delete associated certificates
      await Certificate.deleteMany({ user: user._id });

      // Delete from Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).delete();
      }

      await User.findByIdAndDelete(id);
      return true;
    },
  },
};