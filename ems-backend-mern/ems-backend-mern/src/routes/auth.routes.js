import { Router } from 'express';
import { postLogin, postLogout, postSignup, validateToken } from '../controllers/auth.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = Router();

router.post('/signup', postSignup); // Public signup - no auth required
router.post('/login', postLogin);
router.post('/logout', requireAuth, postLogout);
router.get('/validate', requireAuth, validateToken); // Validate stored token

export default router;
