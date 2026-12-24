import ApiError from '../utils/ApiError.js';
import Shop from '../models/Shop.js';

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(new ApiError(401, 'Authentication required'));
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'Forbidden'));
  next();
};

export const requireOwner = async (req, _res, next) => {
  try {
    if (!req.user) throw new ApiError(401, 'Authentication required');
    if (!req.user.isOwner) throw new ApiError(403, 'Owner account required');

    // Shop must be approved before listing vehicles by admin
    if (!req.user.ownerVerified) {
      throw new ApiError(403, 'Shop verification pending. Wait for admin approval.');
    }
    next();
  } catch (e) { next(e); }
};