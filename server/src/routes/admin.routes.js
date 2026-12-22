import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import { param, query } from 'express-validator';
import {
  listUsers, updateUser,
  listVehiclesAdmin, approveVehicle, rejectVehicle,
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

router.get('/bookings', listBookingsAdmin);
router.get('/audit-logs', listAuditLogs);

export default router;