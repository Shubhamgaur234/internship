import { login, signup, logout } from '../services/auth.service.js';
import { loginSchema, signupSchema } from '../utils/validators.js';

export const postSignup = async (req, res, next) => {
  try {
    const { value, error } = signupSchema.validate(req.body);
    if (error) return next(error);
    const result = await signup(value);
    res.status(201).json({ message: 'Signup successful', ...result });
  } catch (e) { next(e); }
};

export const postLogin = async (req, res, next) => {
  try {
    const { value, error } = loginSchema.validate(req.body);
    if (error) return next(error);
    const { token, jti, exp, role, email } = await login(value);
    res.json({ token, jti, exp, role, email });
  } catch (e) { next(e); }
};

export const postLogout = async (req, res, next) => {
  try {
    const { jti } = req.user;
    const result = await logout({ jti });
    res.json(result);
  } catch (e) { next(e); }
};

export const validateToken = async (req, res, next) => {
  try {
    // req.user is set by the requireAuth middleware
    res.json({
      email: req.user.email,
      role: req.user.role,
      id: req.user.id
    });
  } catch (e) { next(e); }
};
