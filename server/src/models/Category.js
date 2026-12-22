import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    labelNp: { type: String },
    fuelTypes: [{ type: String, enum: ['petrol', 'electric'] }],
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Category', categorySchema);