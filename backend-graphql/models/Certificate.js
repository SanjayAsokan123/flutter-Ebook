// backend-graphql/models/Certificate.js
import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['RPC', 'COURSE', 'OTHER'],
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  number: {
    type: String,
  },
  holderName: {
    type: String,
  },
  issuedDate: {
    type: Date,
  },
  firebaseUrl: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Indexes
certificateSchema.index({ user: 1, type: 1 }, { unique: true });
certificateSchema.index({ number: 1 });
certificateSchema.index({ issuedDate: -1 });

export default mongoose.model('Certificate', certificateSchema);