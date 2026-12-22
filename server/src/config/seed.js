import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './db.js';
import Category from '../models/Category.js';
import Location from '../models/Location.js';

const categories = [
  { key: 'motorcycle', label: 'Motorcycle', labelNp: 'मोटरसाइकल', fuelTypes: ['petrol', 'electric'], displayOrder: 1 },
  { key: 'scooter', label: 'Scooter', labelNp: 'स्कुटर', fuelTypes: ['petrol', 'electric'], displayOrder: 2 },
  { key: 'bicycle', label: 'Bicycle', labelNp: 'साइकल', fuelTypes: ['petrol', 'electric'], displayOrder: 3 },
];

const locations = [
  { name: 'Thamel', district: 'Kathmandu', province: 'Bagmati', coordinates: { lat: 27.7154, lng: 85.3123 }, displayOrder: 1 },
  { name: 'Lakeside', district: 'Kaski', province: 'Gandaki', coordinates: { lat: 28.2096, lng: 83.9556 }, displayOrder: 2 },
  { name: 'Durbar Square', district: 'Lalitpur', province: 'Bagmati', coordinates: { lat: 27.6727, lng: 85.3250 }, displayOrder: 3 },
  { name: 'Bhaktapur Durbar', district: 'Bhaktapur', province: 'Bagmati', coordinates: { lat: 27.6722, lng: 85.4280 }, displayOrder: 4 },
  { name: 'Sauraha', district: 'Chitwan', province: 'Bagmati', coordinates: { lat: 27.5796, lng: 84.4959 }, displayOrder: 5 },
  { name: 'Traffic Chowk', district: 'Butwal', province: 'Lumbini', coordinates: { lat: 27.7000, lng: 83.4500 }, displayOrder: 6 },
  { name: 'Biratnagar Center', district: 'Morang', province: 'Koshi', coordinates: { lat: 26.4525, lng: 87.2718 }, displayOrder: 7 },
];

async function seed() {
  await connectDB();
  for (const c of categories) {
    await Category.updateOne({ key: c.key }, { $set: c }, { upsert: true });
  }
  for (const l of locations) {
    await Location.updateOne(
      { name: l.name, district: l.district },
      { $set: l },
      { upsert: true },
    );
  }
  console.log('[seed] categories + locations upserted');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});