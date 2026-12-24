import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { licenseUpload } from '../middleware/upload.js';
import {
  submitLicenseValidator,
  reviewLicenseValidator,
  licenseIdParam,
} from '../validators/license.validator.js';
import {
  submitLicense,
  getMyLicense,
  listPendingLicenses,
  approveLicense,
  rejectLicense,
} from '../controllers/license.controller.js';
import ApiError from '../utils/ApiError.js';

const router = Router();
router.use(requireAuth);

const ownerOrAdmin = (req, _res, next) => {
  const u = req.user;
  const canReview =
    u.role === 'admin' ||
    (u.isOwner && u.ownerVerified);
  if (!canReview) return next(new ApiError(403, 'Owner or admin access required'));
  next();
};

// Customer
router.post('/', licenseUpload, submitLicenseValidator, validate, submitLicense);
router.get('/me', getMyLicense);

// Owner / Admin review
router.get('/pending', ownerOrAdmin, listPendingLicenses);
router.patch('/:id/approve', ownerOrAdmin, licenseIdParam, validate, approveLicense);
router.patch('/:id/reject', ownerOrAdmin, reviewLicenseValidator, validate, rejectLicense);

export default router;