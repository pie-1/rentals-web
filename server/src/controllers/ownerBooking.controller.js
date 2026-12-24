import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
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
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  }));
});

export const confirmBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.confirmBooking(req.params.id, req.user._id);
  res.json(new ApiResponse(200, { booking }, 'Booking confirmed'));
});

export const rejectBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.rejectBooking(
    req.params.id,
    req.user._id,
    req.body.reason,
  );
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

export const ownerStats = asyncHandler(async (req, res) => {
  const ownerId = new mongoose.Types.ObjectId(req.user._id);

  const [
    vehicles,
    bookings,
    completed,
    active,
    pending,
    confirmed,
  ] = await Promise.all([
    Vehicle.countDocuments({ owner: ownerId }),
    Booking.countDocuments({ owner: ownerId }),
    Booking.countDocuments({ owner: ownerId, status: 'completed' }),
    Booking.countDocuments({ owner: ownerId, status: 'active' }),
    Booking.countDocuments({ owner: ownerId, status: 'pending_payment' }),
    Booking.countDocuments({ owner: ownerId, status: 'confirmed' }),
  ]);

  const revenueAgg = await Booking.aggregate([
    { $match: { owner: ownerId, status: 'completed' } },
    {
      $group: {
        _id: null,
        total: { $sum: '$costBreakdown.ownerPayout' },
        rental: { $sum: '$costBreakdown.rentalCost' },
        commission: { $sum: '$costBreakdown.platformCommission' },
      },
    },
  ]);

  const monthly = await Booking.aggregate([
    { $match: { owner: ownerId, status: 'completed' } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$completedAt' } },
        bookings: { $sum: 1 },
        revenue: { $sum: '$costBreakdown.ownerPayout' },
      },
    },
    { $sort: { _id: 1 } },
    { $limit: 12 },
  ]);

  const statusBreakdown = await Booking.aggregate([
    { $match: { owner: ownerId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  res.json(new ApiResponse(200, {
    vehicles,
    bookings,
    completed,
    active,
    pending,
    confirmed,
    ownerRevenue: revenueAgg[0]?.total || 0,
    ownerRentalGross: revenueAgg[0]?.rental || 0,
    platformCommission: revenueAgg[0]?.commission || 0,
    monthly,
    statusBreakdown,
  }));
});