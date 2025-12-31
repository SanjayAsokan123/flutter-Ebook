// backend-graphql/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },  
  role: {
    type: String,
    enum: ['STUDENT', 'TRAINER'],
    required: true,
    default: 'STUDENT',
  },
  specialization: {
    type: String,
    enum: ['AERIAL_PHOTOGRAPHY', 'SPRAYING', 'SURVEYING', null],
    default: null,
  },
  photoURL: {
    type: String,
  },
  documents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Document',
  }],
  certificates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Certificate',
  }],
  isDatabaseOwner: {
    type: Boolean,
    default: false,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  fcmToken: {
    type: String,
  },
  firebaseUID: {
    type: String,
    unique: true,
    sparse: true,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ firebaseUID: 1 });
userSchema.index({ role: 1 });
userSchema.index({ specialization: 1 });

export default mongoose.model('User', userSchema);