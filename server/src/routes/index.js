import { Router } from 'express';
import authRoutes from './auth.routes.js';
import vehicleRoutes from './vehicle.routes.js';
import ownerRoutes from './owner.routes.js';
import bookingRoutes from './booking.routes.js';
import ownerBookingRoutes from './ownerBooking.routes.js';
import licenseRoutes from './license.routes.js';
import notificationRoutes from './notification.routes.js';
import reviewRoutes from './review.routes.js';
import adminRoutes from './admin.routes.js';
import locationRoutes from './location.routes.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ ok: true }));

router.use('/auth', authRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/owner', ownerRoutes);
router.use('/owner/bookings', ownerBookingRoutes);
router.use('/bookings', bookingRoutes);
router.use('/license', licenseRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reviews', reviewRoutes);
router.use('/admin', adminRoutes);
router.use('/', locationRoutes); // exposes /locations and /categories

export default router;