import Booking from '../models/Booking.js';

export const ACTIVE_BOOKING_STATUSES = ['confirmed', 'active'];

export async function getRentedVehicleSet(vehicleIds) {
  if (!vehicleIds?.length) return new Set();
  const now = new Date();
  const bookings = await Booking.find({
    vehicle: { $in: vehicleIds },
    status: { $in: ACTIVE_BOOKING_STATUSES },
    startDate: { $lte: now },
    endDate: { $gte: now },
  }).select('vehicle');
  return new Set(bookings.map((b) => b.vehicle.toString()));
}

export async function isVehicleCurrentlyRented(vehicleId) {
  const now = new Date();
  const exists = await Booking.exists({
    vehicle: vehicleId,
    status: { $in: ACTIVE_BOOKING_STATUSES },
    startDate: { $lte: now },
    endDate: { $gte: now },
  });
  return Boolean(exists);
}