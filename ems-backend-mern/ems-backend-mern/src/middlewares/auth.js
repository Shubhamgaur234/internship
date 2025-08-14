import { verifyToken } from '../utils/jwt.js';
import BlacklistedToken from '../models/BlacklistedToken.js';
import User from '../models/User.js';
import { Unauthorized, Forbidden } from '../utils/http.js';

export const requireAuth = async (req, _res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw Unauthorized('Missing Authorization header');
    const payload = verifyToken(token);
    const black = await BlacklistedToken.findOne({ jti: payload.jti });
    if (black) throw Unauthorized('Token is blacklisted');

    const user = await User.findById(payload.sub);
    if (!user || !user.enabled) throw Unauthorized('User disabled or not found');

    req.user = { id: user._id.toString(), role: user.role, email: user.email, name: user.name, jti: payload.jti };
    next();
  } catch (e) {
    next(Unauthorized(e.message));
  }
};

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(Unauthorized('Not authenticated'));
  if (!roles.includes(req.user.role)) return next(Forbidden('Insufficient role'));
  next();
};
