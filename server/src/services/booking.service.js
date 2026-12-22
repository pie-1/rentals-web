import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import User from '../models/User.js';
import { env } from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import { computeDuration, computeBreakdown } from '../utils/booking.js';

const ACTIVE_STATUSES = ['pending_payment', 'confirmed', 'active'];

async function findConflict(vehicleId, start, end, session) {
  const query = Booking.find({
    vehicle: vehicleId,
    status: { $in: ACTIVE_STATUSES },
    startDate: { $lt: end },
    endDate: { $gt: start },
  }).select('_id');

  if (session) query.session(session);
  const existing = await query.limit(1);
  return existing[0] || null;
}

function hasRangeConflict(vehicle, start, end) {
  return vehicle.unavailableRanges.some(
    (r) => r.from < end && r.to > start,
  );
}

export async function createBooking({ customerId, vehicleId, startDate, endDate, pickupLocation, notes }) {
  const { start, end, durationHours, durationDays } = computeDuration(startDate, endDate);

  const session = await mongoose.startSession();
  try {
    let booking;

    await session.withTransaction(async () => {
      const vehicle = await Vehicle.findOne({ _id: vehicleId, status: 'approved' }).session(session);
      if (!vehicle) throw new ApiError(404, 'Vehicle not available');

      if (vehicle.owner.equals(customerId)) {
        throw new ApiError(400, 'You cannot book your own vehicle');
      }

      if (hasRangeConflict(vehicle, start, end)) {
        throw new ApiError(409, 'Vehicle is unavailable for the selected dates');
      }

      const conflict = await findConflict(vehicleId, start, end, session);
      if (conflict) throw new ApiError(409, 'Vehicle already booked for the selected dates');

      const customer = await User.findById(customerId).session(session);
      if (!customer) throw new ApiError(404, 'Customer not found');

      const requiresLicense = ['motorcycle', 'scooter'].includes(vehicle.category);
      if (requiresLicense && customer.licenseStatus !== 'approved') {
        throw new ApiError(403, 'Driving license verification required before booking this vehicle');
      }

      const owner = await User.findById(vehicle.owner).session(session);
      const commissionRate = owner?.commissionRate ?? env.DEFAULT_COMMISSION_RATE;

      const costBreakdown = computeBreakdown({
        pricing: vehicle.pricing,
        deposit: vehicle.deposit,
        durationHours,
        durationDays,
        commissionRate,
      });

      const expiresAt = new Date(Date.now() + env.BOOKING_EXPIRY_MINUTES * 60 * 1000);

      const [created] = await Booking.create(
        [
          {
            customer: customerId,
            owner: vehicle.owner,
            vehicle: vehicle._id,
            startDate: start,
            endDate: end,
            durationHours,
            durationDays,
            pickupLocation: pickupLocation || vehicle.pickupLocation,
            pricingSnapshot: {
              perHour: vehicle.pricing.perHour,
              perDay: vehicle.pricing.perDay,
              perWeek: vehicle.pricing.perWeek,
              deposit: vehicle.deposit,
            },
            costBreakdown,
            status: 'pending_payment',
            licenseVerifiedAtBooking: requiresLicense ? customer.licenseStatus === 'approved' : true,
            expiresAt,
            notes,
          },
        ],
        { session },
      );

      booking = created;
    });

    return booking;
  } finally {
    session.endSession();
  }
}

export async function expireStaleBookings() {
  const now = new Date();
  const result = await Booking.updateMany(
    { status: 'pending_payment', expiresAt: { $lte: now } },
    {
      $set: {
        status: 'expired',
        'cancellation.by': 'system',
        'cancellation.reason': 'Payment window expired',
        'cancellation.at': now,
      },
    },
  );
  return result.modifiedCount;
}

export async function confirmBooking(bookingId, ownerId) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.owner.equals(ownerId)) throw new ApiError(403, 'Not your booking');
  if (booking.status !== 'pending_payment') {
    throw new ApiError(400, `Cannot confirm booking in status ${booking.status}`);
  }

  const conflict = await findConflict(booking.vehicle, booking.startDate, booking.endDate);
  if (conflict && !conflict._id.equals(booking._id)) {
    throw new ApiError(409, 'Vehicle already booked for the selected dates');
  }

  booking.status = 'confirmed';
  booking.acceptedAt = new Date();
  await booking.save();
  return booking;
}

export async function rejectBooking(bookingId, ownerId, reason) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.owner.equals(ownerId)) throw new ApiError(403, 'Not your booking');
  if (!['pending_payment', 'confirmed'].includes(booking.status)) {
    throw new ApiError(400, `Cannot reject booking in status ${booking.status}`);
  }
  booking.status = 'rejected';
  booking.cancellation = { by: 'owner', reason: reason || 'Rejected by owner', at: new Date() };
  await booking.save();
  return booking;
}

export async function cancelBooking(bookingId, userId, reason) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');

  const isCustomer = booking.customer.equals(userId);
  const isOwner = booking.owner.equals(userId);
  if (!isCustomer && !isOwner) throw new ApiError(403, 'Not allowed');

  if (!['pending_payment', 'confirmed'].includes(booking.status)) {
    throw new ApiError(400, `Cannot cancel booking in status ${booking.status}`);
  }

  booking.status = 'cancelled';
  booking.cancellation = {
    by: isCustomer ? 'customer' : 'owner',
    reason: reason || 'Cancelled',
    at: new Date(),
    refundAmount: booking.costBreakdown.deposit,
  };
  await booking.save();
  return booking;
}

export async function markActive(bookingId, ownerId) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.owner.equals(ownerId)) throw new ApiError(403, 'Not your booking');
  if (booking.status !== 'confirmed') {
    throw new ApiError(400, `Cannot start booking in status ${booking.status}`);
  }
  booking.status = 'active';
  booking.startedAt = new Date();
  await booking.save();
  return booking;
}

export async function markCompleted(bookingId, ownerId) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.owner.equals(ownerId)) throw new ApiError(403, 'Not your booking');
  if (booking.status !== 'active') {
    throw new ApiError(400, `Cannot complete booking in status ${booking.status}`);
  }
  booking.status = 'completed';
  booking.completedAt = new Date();
  await booking.save();

  await Vehicle.updateOne({ _id: booking.vehicle }, { $inc: { bookingCount: 1 } });
  return booking;
}