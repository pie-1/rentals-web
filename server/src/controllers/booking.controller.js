import Booking from '../models/Booking.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import * as bookingService from '../services/booking.service.js';

export const createBooking = asyncHandler(async (req, res) => {
  const { vehicleId, startDate, endDate, pickupLocation, notes } = req.body;
  const booking = await bookingService.createBooking({
    customerId: req.user._id,
    vehicleId,
    startDate,
    endDate,
    pickupLocation,
    notes,
  });
  res.status(201).json(new ApiResponse(201, { booking }, 'Booking created — pending owner confirmation'));
});

export const listMyBookings = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const filter = { customer: req.user._id };
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('vehicle', 'title brand model images category pickupLocation')
      .populate('owner', 'name phone'),
    Booking.countDocuments(filter),
  ]);

  res.json(new ApiResponse(200, {
    items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  }));
});

export const getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('vehicle')
    .populate('owner', 'name phone email')
    .populate('customer', 'name phone email');
  if (!booking) throw new ApiError(404, 'Booking not found');

  const isInvolved = booking.customer._id.equals(req.user._id)
    || booking.owner._id.equals(req.user._id)
    || req.user.role === 'admin';
  if (!isInvolved) throw new ApiError(403, 'Not allowed');

  res.json(new ApiResponse(200, { booking }));
});

export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.cancelBooking(
    req.params.id,
    req.user._id,
    req.body.reason,
  );
  res.json(new ApiResponse(200, { booking }, 'Booking cancelled'));
});