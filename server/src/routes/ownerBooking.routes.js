import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireOwner } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import {
  listBookingsValidator,
  bookingIdParam,
  rejectBookingValidator,
} from '../validators/booking.validator.js';
import {
  listOwnerBookings,
  confirmBooking,
  rejectBooking,
  startBooking,
  completeBooking,
  ownerStats,
} from '../controllers/ownerBooking.controller.js';

const router = Router();
router.use(requireAuth, requireOwner);

router.get('/stats', ownerStats);
router.get('/', listBookingsValidator, validate, listOwnerBookings);
router.patch('/:id/confirm', bookingIdParam, validate, confirmBooking);
router.patch('/:id/reject', rejectBookingValidator, validate, rejectBooking);
router.patch('/:id/start', bookingIdParam, validate, startBooking);
router.patch('/:id/complete', bookingIdParam, validate, completeBooking);

export default router;