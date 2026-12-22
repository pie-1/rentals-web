import ApiError from '../utils/ApiError.js';
import { env } from '../config/env.js';

export const errorHandler = (err, _req, res, _next) => {
  const status = err instanceof ApiError ? err.statusCode : 500;
  const payload = {
    success: false,
    message: err.message || 'Internal server error',
  };
  if (err.details) payload.details = err.details;
  if (env.NODE_ENV !== 'production') payload.stack = err.stack;

  if (status >= 500) console.error('[error]', err);
  res.status(status).json(payload);
};