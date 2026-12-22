import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import {
  listVehiclesValidator,
  mongoIdParam,
} from '../validators/vehicle.validator.js';
import {
  listVehicles,
  getVehicle,
  getVehicleAvailability,
} from '../controllers/vehicle.controller.js';

const router = Router();

router.get('/', listVehiclesValidator, validate, listVehicles);
router.get('/:id', mongoIdParam, validate, getVehicle);
router.get('/:id/availability', mongoIdParam, validate, getVehicleAvailability);

export default router;