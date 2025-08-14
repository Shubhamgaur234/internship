import mongoose from 'mongoose';

const blacklistedTokenSchema = new mongoose.Schema(
  {
    jti: { type: String, required: true, unique: true, index: true },
    exp: { type: Number, required: true }
  },
  { versionKey: false }
);

export default mongoose.model('BlacklistedToken', blacklistedTokenSchema);
