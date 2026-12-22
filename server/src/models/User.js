import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, unique: true, sparse: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },

    role: { type: String, enum: ['user', 'admin'], default: 'user' },

    isOwner: { type: Boolean, default: false },
    ownerVerified: { type: Boolean, default: false },
    commissionRate: { type: Number, default: env.DEFAULT_COMMISSION_RATE, min: 0, max: 1 },

    address: {
      province: String,
      district: String,
      municipality: String,
      street: String,
    },

    avatar: { type: String, default: null },

    licenseStatus: {
      type: String,
      enum: ['none', 'pending', 'approved', 'rejected'],
      default: 'none',
    },

    savedVehicles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' }],

    isActive: { type: Boolean, default: true },
    lastLoginAt: Date,
  },
  { timestamps: true },
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

export default mongoose.model('User', userSchema);