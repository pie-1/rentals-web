import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createBookingValidator,
  cancelBookingValidator,
  listBookingsValidator,
  bookingIdParam,
} from '../validators/booking.validator.js';
import {
  createBooking,
  listMyBookings,
  getBooking,
  cancelBooking,
} from '../controllers/booking.controller.js';

const router = Router();

router.use(requireAuth);

router.post('/', createBookingValidator, validate, createBooking);
router.get('/me', listBookingsValidator, validate, listMyBookings);
router.get('/:id', bookingIdParam, validate, getBooking);
router.patch('/:id/cancel', cancelBookingValidator, validate, cancelBooking);

export default router;