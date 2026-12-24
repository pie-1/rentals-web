import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import { param } from 'express-validator';
import {
  listUsers, updateUser,
  listVehiclesAdmin, approveVehicle, rejectVehicle,
  listShopsAdmin, approveShop, rejectShop,
  listBookingsAdmin, listAuditLogs, stats,
} from '../controllers/admin.controller.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));

router.get('/stats', stats);

router.get('/users', listUsers);
router.patch('/users/:id', [param('id').isMongoId()], validate, updateUser);

router.get('/vehicles', listVehiclesAdmin);
router.patch('/vehicles/:id/approve', [param('id').isMongoId()], validate, approveVehicle);
router.patch('/vehicles/:id/reject', [param('id').isMongoId()], validate, rejectVehicle);

router.get('/shops', listShopsAdmin);
router.patch('/shops/:id/approve', [param('id').isMongoId()], validate, approveShop);
router.patch('/shops/:id/reject', [param('id').isMongoId()], validate, rejectShop);

router.get('/bookings', listBookingsAdmin);
router.get('/audit-logs', listAuditLogs);

export default router;