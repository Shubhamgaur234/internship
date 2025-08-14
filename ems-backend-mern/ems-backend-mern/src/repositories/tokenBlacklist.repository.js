import BlacklistedToken from '../models/BlacklistedToken.js';

export const addToBlacklist = (jti, exp) => BlacklistedToken.create({ jti, exp });
export const isBlacklisted = (jti) => BlacklistedToken.findOne({ jti });
