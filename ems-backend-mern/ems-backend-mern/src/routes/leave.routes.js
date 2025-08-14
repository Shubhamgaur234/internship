import { Router } from 'express';
import { act, apply, list } from '../controllers/leave.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = Router();

router.use(requireAuth);

router.post('/', requireRole('employee', 'admin'), apply);
router.get('/', requireRole('employee', 'admin'), list);
router.post('/:id/action', requireRole('admin'), act);

export default router;
