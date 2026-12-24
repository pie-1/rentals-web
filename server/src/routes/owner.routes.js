import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireOwner } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import { imageUpload } from '../middleware/upload.js';
import { expandDotted } from '../middleware/expandDotted.js';
import {
  createVehicleValidator,
  updateVehicleValidator,
  mongoIdParam,
} from '../validators/vehicle.validator.js';
import {
  createVehicle,
  listMyVehicles,
  updateMyVehicle,
  deleteMyVehicle,
} from '../controllers/owner.controller.js';

const router = Router();
router.use(requireAuth, requireOwner);

router.post(
  '/vehicles',
  imageUpload,
  expandDotted,
  createVehicleValidator,
  validate,
  createVehicle,
);

router.get('/vehicles', listMyVehicles);
router.patch('/vehicles/:id', updateVehicleValidator, validate, updateMyVehicle);
router.delete('/vehicles/:id', mongoIdParam, validate, deleteMyVehicle);

export default router;