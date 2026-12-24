import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';
import Shop from '../models/Shop.js';
import Booking from '../models/Booking.js';
import AuditLog from '../models/AuditLog.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import { logAction } from '../services/audit.service.js';
import { createNotification } from '../services/notification.service.js';

export const listUsers = asyncHandler(async (req, res) => {
  const { q, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (q) {
    filter.$or = [
      { name: new RegExp(q, 'i') },
      { email: new RegExp(q, 'i') },
      { phone: new RegExp(q, 'i') },
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ]);
  res.json(new ApiResponse(200, {
    items: items.map((u) => u.toSafeJSON()),
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  }));
});

export const updateUser = asyncHandler(async (req, res) => {
  const allowed = ['isActive', 'role', 'isOwner', 'ownerVerified', 'commissionRate'];
  const patch = {};
  for (const k of allowed) if (req.body[k] !== undefined) patch[k] = req.body[k];

  const before = await User.findById(req.params.id);
  if (!before) throw new ApiError(404, 'User not found');

  const user = await User.findByIdAndUpdate(req.params.id, patch, { new: true });

  await logAction({
    actor: req.user._id,
    action: 'user.update',
    entityType: 'User',
    entityId: user._id,
    before: {
      isActive: before.isActive,
      role: before.role,
      isOwner: before.isOwner,
      ownerVerified: before.ownerVerified,
    },
    after: patch,
    ip: req.ip,
  });

  res.json(new ApiResponse(200, { user: user.toSafeJSON() }, 'User updated'));
});

export const listVehiclesAdmin = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Vehicle.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('owner', 'name email phone ownerVerified'),
    Vehicle.countDocuments(filter),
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

export const approveVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) throw new ApiError(404, 'Vehicle not found');
  vehicle.status = 'approved';
  vehicle.rejectionReason = undefined;
  await vehicle.save();

  await logAction({
    actor: req.user._id,
    action: 'vehicle.approve',
    entityType: 'Vehicle',
    entityId: vehicle._id,
    ip: req.ip,
  });
  await createNotification({
    user: vehicle.owner,
    type: 'vehicle_approved',
    title: 'Vehicle approved',
    body: `${vehicle.title} is now live on hamroRentals.`,
  });

  res.json(new ApiResponse(200, { vehicle }, 'Vehicle approved'));
});

export const rejectVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) throw new ApiError(404, 'Vehicle not found');
  vehicle.status = 'rejected';
  vehicle.rejectionReason = req.body.reason || 'Did not meet listing requirements';
  await vehicle.save();

  await logAction({
    actor: req.user._id,
    action: 'vehicle.reject',
    entityType: 'Vehicle',
    entityId: vehicle._id,
    after: { reason: vehicle.rejectionReason },
    ip: req.ip,
  });
  await createNotification({
    user: vehicle.owner,
    type: 'vehicle_rejected',
    title: 'Vehicle rejected',
    body: `Your listing ${vehicle.title} was rejected: ${vehicle.rejectionReason}`,
  });

  res.json(new ApiResponse(200, { vehicle }, 'Vehicle rejected'));
});

export const listShopsAdmin = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.verificationStatus = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Shop.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('owner', 'name email phone'),
    Shop.countDocuments(filter),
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

export const approveShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findById(req.params.id);
  if (!shop) throw new ApiError(404, 'Shop not found');
  shop.verificationStatus = 'approved';
  shop.verifiedBy = req.user._id;
  shop.verifiedAt = new Date();
  shop.rejectionReason = undefined;
  await shop.save();

  await User.updateOne({ _id: shop.owner }, { ownerVerified: true });
  await logAction({
    actor: req.user._id,
    action: 'shop.approve',
    entityType: 'Shop',
    entityId: shop._id,
    ip: req.ip,
  });
  await createNotification({
    user: shop.owner,
    type: 'shop_approved',
    title: 'Shop approved',
    body: `${shop.name} is verified. You can now list vehicles.`,
  });

  res.json(new ApiResponse(200, { shop }, 'Shop approved'));
});

export const rejectShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findById(req.params.id);
  if (!shop) throw new ApiError(404, 'Shop not found');
  shop.verificationStatus = 'rejected';
  shop.verifiedBy = req.user._id;
  shop.verifiedAt = new Date();
  shop.rejectionReason = req.body.reason || 'Verification failed';
  await shop.save();

  await User.updateOne({ _id: shop.owner }, { ownerVerified: false });
  await logAction({
    actor: req.user._id,
    action: 'shop.reject',
    entityType: 'Shop',
    entityId: shop._id,
    after: { reason: shop.rejectionReason },
    ip: req.ip,
  });
  await createNotification({
    user: shop.owner,
    type: 'shop_rejected',
    title: 'Shop rejected',
    body: `Verification rejected: ${shop.rejectionReason}`,
  });

  res.json(new ApiResponse(200, { shop }, 'Shop rejected'));
});

export const listBookingsAdmin = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('customer', 'name email')
      .populate('owner', 'name email')
      .populate('vehicle', 'title brand model'),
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

export const listAuditLogs = asyncHandler(async (_req, res) => {
  const items = await AuditLog.find()
    .sort({ createdAt: -1 })
    .limit(200)
    .populate('actor', 'name email');
  res.json(new ApiResponse(200, { items }));
});

export const stats = asyncHandler(async (_req, res) => {
  const [
    users,
    owners,
    vehicles,
    pendingVehicles,
    pendingShops,
    bookings,
    activeBookings,
    completedBookings,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isOwner: true, ownerVerified: true }),
    Vehicle.countDocuments({ status: 'approved' }),
    Vehicle.countDocuments({ status: 'pending' }),
    Shop.countDocuments({ verificationStatus: 'pending' }),
    Booking.countDocuments(),
    Booking.countDocuments({ status: 'active' }),
    Booking.countDocuments({ status: 'completed' }),
  ]);

  const revenueAgg = await Booking.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$costBreakdown.platformCommission' } } },
  ]);

  const monthlyAgg = await Booking.aggregate([
    { $match: { status: 'completed' } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$completedAt' } },
        bookings: { $sum: 1 },
        revenue: { $sum: '$costBreakdown.platformCommission' },
      },
    },
    { $sort: { _id: 1 } },
    { $limit: 12 },
  ]);

  res.json(new ApiResponse(200, {
    users,
    owners,
    vehicles,
    pendingVehicles,
    pendingShops,
    bookings,
    activeBookings,
    completedBookings,
    platformRevenue: revenueAgg[0]?.total || 0,
    monthly: monthlyAgg,
  }));
});