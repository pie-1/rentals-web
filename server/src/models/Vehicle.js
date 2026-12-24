import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', index: true },

    title: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: Number, min: 1990, max: new Date().getFullYear() + 1 },

    category: { type: String, enum: ['motorcycle', 'scooter', 'bicycle'], required: true },
    fuelType: { type: String, enum: ['petrol', 'electric'], required: true },
    registrationNumber: { type: String, trim: true },

    description: { type: String, maxlength: 2000 },

    specs: {
      engineCC: Number,
      batteryRangeKm: Number,
      chargingTimeHrs: Number,
      mileageKmpl: Number,
      gears: Number,
      frameSize: String,
      weightKg: Number,
    },

    pricing: {
      perHour: { type: Number, required: true, min: 0 },
      perDay:  { type: Number, required: true, min: 0 },
      perWeek: { type: Number, min: 0 },
    },
    deposit: { type: Number, default: 0, min: 0 },

    images: [{ url: String, publicId: String }],
    videos: [{ url: String, publicId: String }],

pickupLocation: {
  name: { type: String, required: true },
  district: { type: String, required: true },
  province: { type: String, required: true },
  municipality: String,
  address: String,
  mapsLink: { type: String, trim: true },
  lat: { type: Number },
  lng: { type: Number },
},

    unavailableRanges: [
      {
        from: { type: Date, required: true },
        to: { type: Date, required: true },
        reason: String,
      },
    ],

    status: {
      type: String,
      enum: ['draft', 'pending', 'approved', 'rejected', 'archived'],
      default: 'pending',
    },
    rejectionReason: String,

    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    bookingCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

vehicleSchema.index({ status: 1, category: 1, fuelType: 1, 'pickupLocation.district': 1 });
vehicleSchema.index({ status: 1, 'pricing.perDay': 1 });
vehicleSchema.index({ title: 'text', brand: 'text', model: 'text' });

export default mongoose.model('Vehicle', vehicleSchema);