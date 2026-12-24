import { body } from 'express-validator';

const phoneRegex = /^\+9779\d{9}$/;

export const registerValidator = [
  body('name').trim().isLength({ min: 2, max: 80 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  body('phone').optional({ checkFalsy: true }).matches(phoneRegex),
  body('accountType').optional().isIn(['customer', 'owner']),

  body('shopName')
    .if(body('accountType').equals('owner'))
    .trim().isLength({ min: 2, max: 120 }).withMessage('Shop name is required for owners'),
  body('shopPhone')
    .if(body('accountType').equals('owner'))
    .matches(phoneRegex).withMessage('Valid +977 shop phone required for owners'),
  body('shopProvince')
    .if(body('accountType').equals('owner'))
    .trim().notEmpty().withMessage('Province is required for owners'),
  body('shopDistrict')
    .if(body('accountType').equals('owner'))
    .trim().notEmpty().withMessage('District is required for owners'),
  body('shopMapsLink')
    .optional({ checkFalsy: true })
    .isString().trim(),
  body('shopLat').optional({ checkFalsy: true }).isFloat({ min: -90, max: 90 }),
  body('shopLng').optional({ checkFalsy: true }).isFloat({ min: -180, max: 180 }),
];

export const loginValidator = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];