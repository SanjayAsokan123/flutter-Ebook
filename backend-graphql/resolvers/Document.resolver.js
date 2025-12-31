// backend-graphql/resolvers/Document.resolver.js
import Document from '../models/Document.js';
import User from '../models/User.js';
import { firestore } from '../config/firebase-admin.js';

export default {
  Query: {
    getMyDocuments: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      return Document.find({ user: user._id }).sort({ uploadedAt: -1 });
    },

    getDocumentByType: async (_, { type }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      return Document.findOne({ user: user._id, type });
    },

    getUserDocuments: async (_, { userId }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return Document.find({ user: userId }).sort({ uploadedAt: -1 });
    },

    getAllDocuments: async (_, __, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      return Document.find()
        .populate('user')
        .sort({ uploadedAt: -1 });
    },
  },

  Mutation: {
    uploadDocument: async (_, { input }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const user = await User.findOne({ email: context.user.email });
      if (!user) {
        throw new Error('User not found');
      }

      // Check if document already exists
      let document = await Document.findOne({ 
        user: user._id, 
        type: input.type 
      });

      if (document) {
        // Update existing document
        document = await Document.findByIdAndUpdate(
          document._id,
          { 
            ...input,
            uploadedAt: new Date(),
          },
          { new: true }
        );
      } else {
        // Create new document
        document = new Document({
          ...input,
          user: user._id,
          uploaded: true,
          uploadedAt: new Date(),
        });
        await document.save();

        // Add document to user
        user.documents.push(document._id);
        await user.save();
      }

      // Sync with Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).set({
          documents: {
            [input.type.toLowerCase()]: {
              uploaded: true,
              url: input.url,
              fileName: input.fileName,
              uploadedAt: new Date().toISOString(),
            },
          },
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
      }

      return document;
    },

    updateDocument: async (_, { id, input }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const document = await Document.findById(id);
      if (!document) {
        throw new Error('Document not found');
      }

      // Check ownership
      const user = await User.findOne({ email: context.user.email });
      if (document.user.toString() !== user._id.toString() && 
          !user.isAdmin && !user.isDatabaseOwner) {
        throw new Error('Permission denied');
      }

      const updatedDocument = await Document.findByIdAndUpdate(
        id,
        { 
          ...input,
          uploadedAt: new Date(),
        },
        { new: true }
      );

      // Sync with Firestore
      if (user.firebaseUID) {
        await firestore.collection('users').doc(user.firebaseUID).set({
          documents: {
            [input.type.toLowerCase()]: {
              uploaded: true,
              url: input.url,
              fileName: input.fileName,
              uploadedAt: new Date().toISOString(),
            },
          },
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
      }

      return updatedDocument;
    },

    deleteDocument: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const document = await Document.findById(id);
      if (!document) {
        throw new Error('Document not found');
      }

      // Check ownership
      const user = await User.findOne({ email: context.user.email });
      if (document.user.toString() !== user._id.toString() && 
          !user.isAdmin && !user.isDatabaseOwner) {
        throw new Error('Permission denied');
      }

      // Remove document from user
      await User.findByIdAndUpdate(
        user._id,
        { $pull: { documents: document._id } }
      );

      // Delete from Firestore
      if (user.firebaseUID) {
        const docType = document.type.toLowerCase();
        await firestore.collection('users').doc(user.firebaseUID).set({
          documents: {
            [docType]: {
              uploaded: false,
              url: null,
              fileName: null,
              uploadedAt: null,
            },
          },
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
      }

      await Document.findByIdAndDelete(id);
      return true;
    },

    verifyDocument: async (_, { id }, context) => {
      if (!context.user?.email) {
        throw new Error('Unauthorized');
      }

      const currentUser = await User.findOne({ email: context.user.email });
      if (!currentUser.isAdmin && !currentUser.isDatabaseOwner) {
        throw new Error('Permission denied: Admin access required');
      }

      const document = await Document.findByIdAndUpdate(
        id,
        { uploaded: true },
        { new: true }
      );

      if (!document) {
        throw new Error('Document not found');
      }

      return document;
    },
  },
};