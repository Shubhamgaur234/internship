import { Router } from 'express';
import { add, getById, list, remove, update } from '../controllers/employee.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', requireRole('admin'), list);
router.get('/:id', getById);
router.post('/', requireRole('admin'), add);
router.patch('/:id', update);
router.delete('/:id', requireRole('admin'), remove);

export default router;

