import mongoose from 'mongoose';

const licenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

    licenseNumber: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    expiryDate: { type: Date, required: true },

    front: { url: String, publicId: String },
    back: { url: String, publicId: String },

    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: Date,
    rejectionReason: String,
  },
  { timestamps: true },
);

export default mongoose.model('LicenseVerification', licenseSchema);