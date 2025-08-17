import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Employee from '../models/Employee.js';
import { signToken } from '../utils/jwt.js';
import BlacklistedToken from '../models/BlacklistedToken.js';

export const signup = async ({ email, password, name }) => {
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const err = new Error("User with this email already exists");
    err.status = 400;
    throw err;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new user with employee role by default
  const user = new User({
    email,
    password: hashedPassword,
    name,
    role: 'employee', // All new users get employee role
    enabled: true
  });

  await user.save();

  // Create employee profile for the new user
  const employee = new Employee({
    _empid: `EMP${Date.now()}`, // Generate unique employee ID
    user: user._id,
    remainingLeave: 20, // Default leave balance
    active: true
  });

  await employee.save();

  // Return user info (without password)
  const { password: _, ...userInfo } = user.toObject();
  return userInfo;
};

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

export const logout = async ({ jti }) => {
  // Add token to blacklist
  const blacklistedToken = new BlacklistedToken({ jti });
  await blacklistedToken.save();
  
  return { message: 'Logout successful' };
};
