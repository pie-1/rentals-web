import ApiError from '../utils/ApiError.js';

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(new ApiError(401, 'Authentication required'));
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'Forbidden'));
  next();
};

export const requireOwner = (req, _res, next) => {
  if (!req.user) return next(new ApiError(401, 'Authentication required'));
  if (!req.user.isOwner || !req.user.ownerVerified) {
    return next(new ApiError(403, 'Verified owner account required'));
  }
  next();
};