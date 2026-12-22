import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },

    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    durationHours: { type: Number, required: true },
    durationDays: { type: Number, required: true },

    pickupLocation: {
      name: String,
      district: String,
      province: String,
      municipality: String,
      address: String,
      lat: Number,
      lng: Number,
    },

    pricingSnapshot: {
      perHour: Number,
      perDay: Number,
      perWeek: Number,
      deposit: Number,
    },
    costBreakdown: {
      rentalCost: { type: Number, required: true },
      deposit: { type: Number, default: 0 },
      platformCommission: { type: Number, default: 0 },
      ownerPayout: { type: Number, default: 0 },
      total: { type: Number, required: true },
    },

    status: {
      type: String,
      enum: ['pending_payment', 'confirmed', 'active', 'completed', 'cancelled', 'expired', 'rejected'],
      default: 'pending_payment',
      index: true,
    },

    licenseVerifiedAtBooking: { type: Boolean, default: false },
    paymentMethod: { type: String, enum: ['cash', 'esewa', 'khalti', 'fonepay'], default: 'cash' },

    cancellation: {
      by: { type: String, enum: ['customer', 'owner', 'admin', 'system'] },
      reason: String,
      at: Date,
      refundAmount: Number,
    },

    expiresAt: { type: Date, index: true },
    acceptedAt: Date,
    startedAt: Date,
    completedAt: Date,

    notes: String,
  },
  { timestamps: true },
);

bookingSchema.index({ vehicle: 1, startDate: 1, endDate: 1, status: 1 });
bookingSchema.index({ status: 1, expiresAt: 1 });

export default mongoose.model('Booking', bookingSchema);