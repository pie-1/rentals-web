import Booking from '../models/Booking.js';

export const ACTIVE_BOOKING_STATUSES = ['confirmed', 'active'];

export async function getRentedVehicleSet(vehicleIds) {
  if (!vehicleIds?.length) return new Set();
  const bookings = await Booking.find({
    vehicle: { $in: vehicleIds },
    status: { $in: ACTIVE_BOOKING_STATUSES },
  }).select('vehicle');
  return new Set(bookings.map((b) => b.vehicle.toString()));
}

export async function isVehicleCurrentlyRented(vehicleId) {
  const exists = await Booking.exists({
    vehicle: vehicleId,
    status: { $in: ACTIVE_BOOKING_STATUSES },
  });
  return Boolean(exists);
}