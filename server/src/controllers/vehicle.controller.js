import Vehicle from '../models/Vehicle.js';
import Booking from '../models/Booking.js';
import { getRentedVehicleSet, isVehicleCurrentlyRented } from '../utils/availability.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';

const RENTED_STATUSES = ['confirmed', 'active'];

async function rentedVehicleIds(vehicleIds) {
  const now = new Date();
  const bookings = await Booking.find({
    vehicle: { $in: vehicleIds },
    status: { $in: RENTED_STATUSES },
    startDate: { $lte: now },
    endDate: { $gte: now },
  }).select('vehicle');
  return new Set(bookings.map((b) => b.vehicle.toString()));
}

export const listVehicles = asyncHandler(async (req, res) => {
  const {
    page = 1, limit = 12, category, fuelType,
    district, minPrice, maxPrice, q, sort = 'newest',
  } = req.query;

  const filter = { status: 'approved' };
  if (category) filter.category = category;
  if (fuelType) filter.fuelType = fuelType;
  if (district) filter['pickupLocation.district'] = district;
  if (minPrice || maxPrice) {
    filter['pricing.perDay'] = {};
    if (minPrice) filter['pricing.perDay'].$gte = Number(minPrice);
    if (maxPrice) filter['pricing.perDay'].$lte = Number(maxPrice);
  }
  if (q) filter.$text = { $search: q };

  const sorts = {
    newest: { createdAt: -1 },
    price_asc: { 'pricing.perDay': 1 },
    price_desc: { 'pricing.perDay': -1 },
    rating: { ratingAvg: -1, ratingCount: -1 },
    popular: { bookingCount: -1 },
  };

  const skip = (Number(page) - 1) * Number(limit);
  const [vehicles, total] = await Promise.all([
    Vehicle.find(filter)
      .sort(sorts[sort] || sorts.newest)
      .skip(skip)
      .limit(Number(limit))
      .populate('owner', 'name ownerVerified avatar'),
    Vehicle.countDocuments(filter),
  ]);

  const rentedSet = await getRentedVehicleSet(vehicles.map((v) => v._id));
  const items = vehicles.map((v) => ({
    ...v.toObject(),
    isCurrentlyRented: rentedSet.has(v._id.toString()),
  }));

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

export const getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({ _id: req.params.id, status: 'approved' })
    .populate('owner', 'name ownerVerified avatar phone')
    .populate('shop', 'name address coordinates phone openingHours images mapsLink');
  if (!vehicle) throw new ApiError(404, 'Vehicle not found');

  const isCurrentlyRented = await isVehicleCurrentlyRented(vehicle._id);

  res.json(new ApiResponse(200, {
    vehicle: { ...vehicle.toObject(), isCurrentlyRented },
  }));
});

export const getVehicleAvailability = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  if (!from || !to) throw new ApiError(422, 'from and to query params are required');

  const vehicle = await Vehicle.findById(req.params.id).select('unavailableRanges status');
  if (!vehicle || vehicle.status !== 'approved') throw new ApiError(404, 'Vehicle not found');

  const conflicts = await Booking.find({
    vehicle: req.params.id,
    status: { $in: ['pending_payment', 'confirmed', 'active'] },
    startDate: { $lt: new Date(to) },
    endDate: { $gt: new Date(from) },
  }).select('startDate endDate status');

  const blocked = [
    ...vehicle.unavailableRanges.filter(
      (r) => r.from < new Date(to) && r.to > new Date(from),
    ),
    ...conflicts,
  ];

  res.json(new ApiResponse(200, { available: blocked.length === 0, blocked }));
});