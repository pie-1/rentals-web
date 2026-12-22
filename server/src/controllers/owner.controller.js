import Vehicle from '../models/Vehicle.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import { uploadVehicleImages, destroyAsset } from '../services/cloudinary.service.js';

export const createVehicle = asyncHandler(async (req, res) => {
  let images = [];
  if (req.files?.length) {
    images = await uploadVehicleImages(req.files, req.user._id);
  }

  const vehicle = await Vehicle.create({
    ...req.body,
    owner: req.user._id,
    images,
    status: 'pending',
  });
  res.status(201).json(new ApiResponse(201, { vehicle }, 'Vehicle submitted for approval'));
});

export const listMyVehicles = asyncHandler(async (req, res) => {
  const vehicles = await Vehicle.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(new ApiResponse(200, { vehicles }));
});

export const updateMyVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({ _id: req.params.id, owner: req.user._id });
  if (!vehicle) throw new ApiError(404, 'Vehicle not found');

  const editable = [
    'title', 'brand', 'model', 'year', 'category', 'fuelType',
    'registrationNumber', 'description', 'specs', 'pricing', 'deposit',
    'pickupLocation', 'images', 'videos', 'unavailableRanges',
  ];
  for (const key of editable) {
    if (req.body[key] !== undefined) vehicle[key] = req.body[key];
  }
  if (vehicle.status === 'rejected') vehicle.status = 'pending';
  await vehicle.save();
  res.json(new ApiResponse(200, { vehicle }, 'Vehicle updated'));
});

export const deleteMyVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!vehicle) throw new ApiError(404, 'Vehicle not found');
  // cleanup Cloudinary
  await Promise.all((vehicle.images || []).map((i) => destroyAsset(i.publicId)));
  res.json(new ApiResponse(200, null, 'Vehicle deleted'));
});