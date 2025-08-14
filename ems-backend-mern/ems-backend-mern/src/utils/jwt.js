import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
dotenv.config();

const { JWT_SECRET, JWT_EXPIRES_IN = '1d', JWT_ISS = 'ems.api', JWT_AUD = 'ems.client' } = process.env;

export const signToken = (payload) => {
  const jti = uuidv4();
  
  if (!payload.sub) payload.sub = payload.id;

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
    issuer: JWT_ISS,
    audience: JWT_AUD,
    jwtid: jti
  });
  const decoded = jwt.decode(token);
  return { token, jti, exp: decoded.exp };
};

export const verifyToken = (token) => jwt.verify(token, JWT_SECRET, { issuer: JWT_ISS, audience: JWT_AUD });
