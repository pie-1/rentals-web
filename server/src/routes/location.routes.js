import { Router } from 'express';
import Location from '../models/Location.js';
import Category from '../models/Category.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

const router = Router();

router.get('/locations', asyncHandler(async (_req, res) => {
  const items = await Location.find({ isActive: true }).sort({ displayOrder: 1, name: 1 });
  res.json(new ApiResponse(200, { items }));
}));

router.get('/categories', asyncHandler(async (_req, res) => {
  const items = await Category.find({ isActive: true }).sort({ displayOrder: 1 });
  res.json(new ApiResponse(200, { items }));
}));

export default router;