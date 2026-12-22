import Booking from '../models/Booking.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import * as bookingService from '../services/booking.service.js';

export const listOwnerBookings = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const filter = { owner: req.user._id };
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('vehicle', 'title brand model images category')
      .populate('customer', 'name phone email licenseStatus'),
    Booking.countDocuments(filter),
  ]);

  res.json(new ApiResponse(200, {
    items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  }));
});

export const confirmBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.confirmBooking(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { booking }, 'Booking confirmed'));
});

export const rejectBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.rejectBooking(req.params.id, req.user._id, req.body.reason);
  res.json(new ApiResponse(200, { booking }, 'Booking rejected'));
});

export const startBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.markActive(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { booking }, 'Booking started'));
});

export const completeBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.markCompleted(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { booking }, 'Booking completed'));
});