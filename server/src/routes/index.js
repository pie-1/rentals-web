import { Router } from 'express';
import authRoutes from './auth.routes.js';
import vehicleRoutes from './vehicle.routes.js';
import ownerRoutes from './owner.routes.js';
import bookingRoutes from './booking.routes.js';
import ownerBookingRoutes from './ownerBooking.routes.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ ok: true }));
router.use('/auth', authRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/owner', ownerRoutes);
router.use('/bookings', bookingRoutes);
router.use('/owner/bookings', ownerBookingRoutes);

export default router;