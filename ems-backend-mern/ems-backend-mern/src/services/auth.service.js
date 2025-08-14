import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';
import { generateToken } from '../utils/jwt.js';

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

  const { token, jti, exp } = generateToken(user);

  return {
    token,
    jti,
    exp,
    role: user.role,
    email: user.email
  };
};
