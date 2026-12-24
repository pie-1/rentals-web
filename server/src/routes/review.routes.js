import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { body, param } from 'express-validator';
import { createReview, listVehicleReviews } from '../controllers/review.controller.js';

const router = Router();

router.post(
  '/',
  requireAuth,
  [body('bookingId').isMongoId(), body('rating').isInt({ min: 1, max: 5 }), body('comment').optional().isString().isLength({ max: 1000 })],
  validate,
  createReview,
);

router.get('/vehicle/:vehicleId', [param('vehicleId').isMongoId()], validate, listVehicleReviews);

export default router;