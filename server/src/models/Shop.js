import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, maxlength: 1000 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },

    address: {
      province: { type: String, required: true },
      district: { type: String, required: true },
      municipality: { type: String },
      street: { type: String },
    },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    mapsLink: { type: String, trim: true }, 

    logo: { type: String },
    images: [{ url: String, publicId: String }],
    openingHours: { type: String, default: '7:00 – 20:00' },

    verificationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    rejectionReason: String,
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    verifiedAt: Date,

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

shopSchema.index({ name: 'text', description: 'text' });
shopSchema.index({ 'address.district': 1, verificationStatus: 1 });

export default mongoose.model('Shop', shopSchema);