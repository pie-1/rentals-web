import { body, param } from 'express-validator';

export const submitLicenseValidator = [
  body('licenseNumber').trim().isLength({ min: 3, max: 40 }),
  body('category').trim().notEmpty(),
  body('expiryDate').isISO8601(),
];

export const reviewLicenseValidator = [
  param('id').isMongoId(),
  body('reason').optional().isString().isLength({ max: 300 }),
];

export const licenseIdParam = [param('id').isMongoId()];