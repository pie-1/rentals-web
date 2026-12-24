import { body, param, query } from 'express-validator';

const fuelTypes = ['petrol', 'electric'];
const categories = ['motorcycle', 'scooter', 'bicycle'];

export const createVehicleValidator = [
  body('title').trim().isLength({ min: 2, max: 120 }),
  body('brand').trim().notEmpty(),
  body('model').trim().notEmpty(),
  body('category').isIn(categories),
  body('fuelType').isIn(fuelTypes),
  body('year').optional({ checkFalsy: true }).isInt({ min: 1990, max: 2100 }),
  body('pricing.perHour').isFloat({ min: 0 }),
  body('pricing.perDay').isFloat({ min: 0 }),
  body('pricing.perWeek').optional({ checkFalsy: true }).isFloat({ min: 0 }),
  body('deposit').optional({ checkFalsy: true }).isFloat({ min: 0 }),
  body('pickupLocation.name').trim().notEmpty(),
  body('pickupLocation.district').trim().notEmpty(),
  body('pickupLocation.province').trim().notEmpty(),
  body('pickupLocation.mapsLink').optional({ checkFalsy: true }).isString().trim(),
  body('pickupLocation.lat').optional({ checkFalsy: true }).isFloat({ min: -90, max: 90 }),
  body('pickupLocation.lng').optional({ checkFalsy: true }).isFloat({ min: -180, max: 180 }),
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
  query('category').optional({ checkFalsy: true }).isIn(categories),
  query('fuelType').optional({ checkFalsy: true }).isIn(fuelTypes),
  query('district').optional({ checkFalsy: true }).isString().trim(),
  query('q').optional({ checkFalsy: true }).isString().trim(),
  query('minPrice').optional({ checkFalsy: true }).isFloat({ min: 0 }),
  query('maxPrice').optional({ checkFalsy: true }).isFloat({ min: 0 }),
  query('sort').optional({ checkFalsy: true }).isIn(['newest', 'price_asc', 'price_desc', 'rating', 'popular']),
];

export const mongoIdParam = [param('id').isMongoId()];