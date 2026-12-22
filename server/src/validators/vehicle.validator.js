import { body, param, query } from 'express-validator';

const fuelTypes = ['petrol', 'electric'];
const categories = ['motorcycle', 'scooter', 'bicycle'];

export const createVehicleValidator = [
  body('title').trim().isLength({ min: 2, max: 120 }),
  body('brand').trim().notEmpty(),
  body('model').trim().notEmpty(),
  body('category').isIn(categories),
  body('fuelType').isIn(fuelTypes),
  body('year').optional().isInt({ min: 1990, max: 2100 }),
  body('pricing.perHour').isFloat({ min: 0 }),
  body('pricing.perDay').isFloat({ min: 0 }),
  body('pricing.perWeek').optional().isFloat({ min: 0 }),
  body('deposit').optional().isFloat({ min: 0 }),
  body('pickupLocation.name').trim().notEmpty(),
  body('pickupLocation.district').trim().notEmpty(),
  body('pickupLocation.province').trim().notEmpty(),
  body('pickupLocation.lat').isFloat({ min: -90, max: 90 }),
  body('pickupLocation.lng').isFloat({ min: -180, max: 180 }),
];

export const updateVehicleValidator = [
  param('id').isMongoId(),
  body('title').optional().trim().isLength({ min: 2, max: 120 }),
  body('brand').optional().trim().notEmpty(),
  body('model').optional().trim().notEmpty(),
  body('category').optional().isIn(categories),
  body('fuelType').optional().isIn(fuelTypes),
  body('pricing.perHour').optional().isFloat({ min: 0 }),
  body('pricing.perDay').optional().isFloat({ min: 0 }),
  body('pricing.perWeek').optional().isFloat({ min: 0 }),
  body('deposit').optional().isFloat({ min: 0 }),
];

export const listVehiclesValidator = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isIn(categories),
  query('fuelType').optional().isIn(fuelTypes),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('sort').optional().isIn(['newest', 'price_asc', 'price_desc', 'rating', 'popular']),
];

export const mongoIdParam = [param('id').isMongoId()];