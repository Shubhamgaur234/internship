import { Router } from 'express';
import { postLogin, postLogout, postSignup } from '../controllers/auth.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = Router();

router.post('/signup', requireAuth, requireRole('admin'), postSignup);
router.post('/login', postLogin);
router.post('/logout', requireAuth, postLogout);

export default router;
