// backend-graphql/resolvers/Certificate.resolver.js
import Certificate from '../models/Certificate.js';
import User from '../models/User.js';
import { firestore } from '../config/firebase-admin.js';

export default {
  Query: {
    getMyCertificates: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      return Certificate.find({ user: user._id, isActive: true })
        .sort({ issuedDate: -1 });
    },

    getCertificateByType: async (_, { type }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      return Certificate.findOne({ user: user._id, type, isActive: true });
    },

    getUserCertificates: async (_, { userId }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return Certificate.find({ user: userId })
        .populate('user')
        .sort({ issuedDate: -1 });
    },

    getAllCertificates: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return Certificate.find()
        .populate('user')
        .sort({ issuedDate: -1 });
    },

    getActiveCertificates: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return Certificate.find({ isActive: true })
        .populate('user')
        .sort({ issuedDate: -1 });
    },
  },

  Mutation: {
    addCertificate: async (_, { input }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      // Check if certificate already exists
      let certificate = await Certificate.findOne({ 
        user: user._id, 
        type: input.type 
      });

      if (certificate) {
        // Update existing certificate
        certificate = await Certificate.findByIdAndUpdate(
          certificate._id,
          { 
            ...input,
            isActive: true,
          },
          { new: true }
        );
      } else {
        // Create new certificate
        certificate = new Certificate({
          ...input,
          user: user._id,
          isActive: true,
        });
        await certificate.save();

        // Add certificate to user
        user.certificates.push(certificate._id);
        await user.save();
      }

      // Sync with Firestore
      if (user.firebaseUID) {
        const firestoreData = {
          url: input.url,
          isActive: true,
          updatedAt: new Date().toISOString(),
        };

        if (input.type === 'RPC') {
          firestoreData.rpcNumber = input.number;
          firestoreData.rpcHolderName = input.holderName;
          firestoreData.rpcIssuedDate = input.issuedDate;
          firestoreData.rpcCertificateUrl = input.url;
        } else if (input.type === 'COURSE') {
          firestoreData.courseCertificateUrl = input.url;
        }

        await firestore.collection('users').doc(user.firebaseUID).set({
          ...firestoreData,
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
      }

      return certificate;
    },

    updateCertificate: async (_, { id, input }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const certificate = await Certificate.findById(id);
      if (!certificate) {
        throw new Error('Certificate not found');
      }

      // Check ownership
      const user = await User.findOne({ email: context.user.email });
      if (certificate.user.toString() !== user._id.toString() && 
          !user.isAdmin && !user.isDatabaseOwner) {
        throw new Error('Permission denied');
      }

      const updatedCertificate = await Certificate.findByIdAndUpdate(
        id,
        { ...input },
        { new: true }
      );

      // Sync with Firestore
      if (user.firebaseUID) {
        const firestoreData = {
          url: input.url,
          updatedAt: new Date().toISOString(),
        };

        if (input.type === 'RPC') {
          firestoreData.rpcNumber = input.number;
          firestoreData.rpcHolderName = input.holderName;
          firestoreData.rpcIssuedDate = input.issuedDate;
          firestoreData.rpcCertificateUrl = input.url;
        } else if (input.type === 'COURSE') {
          firestoreData.courseCertificateUrl = input.url;
        }

        await firestore.collection('users').doc(user.firebaseUID).set({
          ...firestoreData,
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
      }

      return updatedCertificate;
    },

    deleteCertificate: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const certificate = await Certificate.findById(id);
      if (!certificate) {
        throw new Error('Certificate not found');
      }

      // Check ownership
      const user = await User.findOne({ email: context.user.email });
      if (certificate.user.toString() !== user._id.toString() && 
          !user.isAdmin && !user.isDatabaseOwner) {
        throw new Error('Permission denied');
      }

      // Remove certificate from user
      await User.findByIdAndUpdate(
        user._id,
        { $pull: { certificates: certificate._id } }
      );

      // Sync with Firestore
      if (user.firebaseUID) {
        if (certificate.type === 'RPC') {
          await firestore.collection('users').doc(user.firebaseUID).set({
            rpcCertificateUrl: null,
            rpcNumber: null,
            rpcHolderName: null,
            rpcIssuedDate: null,
            lastUpdated: new Date().toISOString(),
          }, { merge: true });
        } else if (certificate.type === 'COURSE') {
          await firestore.collection('users').doc(user.firebaseUID).set({
            courseCertificateUrl: null,
            lastUpdated: new Date().toISOString(),
          }, { merge: true });
        }
      }

      await Certificate.findByIdAndDelete(id);
      return true;
    },

    deactivateCertificate: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      const certificate = await Certificate.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
      );

      if (!certificate) {
        throw new Error('Certificate not found');
      }

      return certificate;
    },

    renewCertificate: async (_, { id, newExpiry }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      const certificate = await Certificate.findByIdAndUpdate(
        id,
        { 
          issuedDate: new Date(newExpiry),
          isActive: true,
        },
        { new: true }
      );

      if (!certificate) {
        throw new Error('Certificate not found');
      }

      return certificate;
    },
  },
};