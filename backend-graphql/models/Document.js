// backend-graphql/models/Document.js
import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['MARK_SHEET', 'E_AADHAR', 'ID_PROOF', 'PASSPORT_PHOTO', 'MEDICAL_CERTIFICATE'],
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  uploaded: {
    type: Boolean,
    default: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
  fileSize: {
    type: Number,
    required: true,
  },
  contentType: {
    type: String,
    required: true,
  },
  firebasePath: {
    type: String,
  },
}, {
  timestamps: true,
});

// Indexes
documentSchema.index({ user: 1, type: 1 }, { unique: true });
documentSchema.index({ uploadedAt: -1 });

export default mongoose.model('Document', documentSchema);