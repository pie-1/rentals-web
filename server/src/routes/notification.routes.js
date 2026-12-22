import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { param } from 'express-validator';
import { listNotifications, markRead } from '../controllers/notification.controller.js';

const router = Router();
router.use(requireAuth);

router.get('/', listNotifications);
router.patch('/:id/read', [param('id').isMongoId()], validate, markRead);

export default router;