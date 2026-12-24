import LicenseVerification from '../models/LicenseVerification.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import { uploadPrivateDoc } from '../services/cloudinary.service.js';
import { createNotification } from '../services/notification.service.js';

export const submitLicense = asyncHandler(async (req, res) => {
  const { licenseNumber, category, expiryDate } = req.body;
  if (!req.files?.front?.[0]) {
    throw new ApiError(422, 'Front image of license is required');
  }

  const existing = await LicenseVerification.findOne({ user: req.user._id });
  if (existing && existing.status === 'pending') {
    throw new ApiError(409, 'A license verification is already pending review');
  }
  if (existing && existing.status === 'approved') {
    throw new ApiError(409, 'License already approved');
  }

  const folder = `hamroRentals/licenses/${req.user._id}`;
  const front = await uploadPrivateDoc(req.files.front[0].buffer, folder);
  const back = req.files?.back?.[0]
    ? await uploadPrivateDoc(req.files.back[0].buffer, folder)
    : null;

  const doc = await LicenseVerification.findOneAndUpdate(
    { user: req.user._id },
    {
      licenseNumber,
      category,
      expiryDate,
      front,
      back,
      status: 'pending',
      rejectionReason: undefined,
      reviewedBy: undefined,
      reviewedAt: undefined,
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );

  await User.updateOne({ _id: req.user._id }, { licenseStatus: 'pending' });

  res.status(201).json(new ApiResponse(201, { license: doc }, 'License submitted for review'));
});

export const getMyLicense = asyncHandler(async (req, res) => {
  const doc = await LicenseVerification.findOne({ user: req.user._id });
  res.json(new ApiResponse(200, { license: doc }));
});

export const listPendingLicenses = asyncHandler(async (_req, res) => {
  const docs = await LicenseVerification.find({ status: 'pending' })
    .populate('user', 'name email phone licenseStatus')
    .sort({ createdAt: 1 });
  res.json(new ApiResponse(200, { items: docs }));
});

export const approveLicense = asyncHandler(async (req, res) => {
  const doc = await LicenseVerification.findById(req.params.id);
  if (!doc) throw new ApiError(404, 'License not found');
  if (doc.status !== 'pending') {
    throw new ApiError(409, `Cannot approve a license in status '${doc.status}'`);
  }
  if (doc.expiryDate && new Date(doc.expiryDate) < new Date()) {
    throw new ApiError(422, 'License is already expired');
  }

  doc.status = 'approved';
  doc.reviewedBy = req.user._id;
  doc.reviewedAt = new Date();
  doc.rejectionReason = undefined;
  await doc.save();

  await User.updateOne({ _id: doc.user }, { licenseStatus: 'approved' });

  await createNotification({
    user: doc.user,
    type: 'license_approved',
    title: 'License approved',
    body: 'Your driving license has been verified. You can now book motorcycles and scooters.',
  });

  res.json(new ApiResponse(200, { license: doc }, 'License approved'));
});

export const rejectLicense = asyncHandler(async (req, res) => {
  const doc = await LicenseVerification.findById(req.params.id);
  if (!doc) throw new ApiError(404, 'License not found');
  if (doc.status !== 'pending') {
    throw new ApiError(409, `Cannot reject a license in status '${doc.status}'`);
  }

  doc.status = 'rejected';
  doc.reviewedBy = req.user._id;
  doc.reviewedAt = new Date();
  doc.rejectionReason = req.body.reason || 'Document unclear or invalid';
  await doc.save();

  await User.updateOne({ _id: doc.user }, { licenseStatus: 'rejected' });

  await createNotification({
    user: doc.user,
    type: 'license_rejected',
    title: 'License rejected',
    body: `Your license verification was rejected: ${doc.rejectionReason}`,
  });

  res.json(new ApiResponse(200, { license: doc }, 'License rejected'));
});