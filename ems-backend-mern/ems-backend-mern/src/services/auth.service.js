import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const payload = { id: user._id, email: user.email, role: user.role };
  const { token, jti, exp } = signToken(payload);

  return {
    token,
    jti,
    exp,
    role: user.role,
    email: user.email
  };
};
