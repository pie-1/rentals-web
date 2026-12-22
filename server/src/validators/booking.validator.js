import { body, param, query } from 'express-validator';

export const createBookingValidator = [
  body('vehicleId').isMongoId(),
  body('startDate').isISO8601(),
  body('endDate').isISO8601(),
  body('pickupLocation').optional().isObject(),
  body('notes').optional().isString().isLength({ max: 500 }),
];

export const cancelBookingValidator = [
  param('id').isMongoId(),
  body('reason').optional().isString().isLength({ max: 300 }),
];

export const rejectBookingValidator = [
  param('id').isMongoId(),
  body('reason').optional().isString().isLength({ max: 300 }),
];

export const listBookingsValidator = [
  query('status').optional().isIn([
    'pending_payment', 'confirmed', 'active', 'completed', 'cancelled', 'expired', 'rejected',
  ]),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
];

export const bookingIdParam = [param('id').isMongoId()];