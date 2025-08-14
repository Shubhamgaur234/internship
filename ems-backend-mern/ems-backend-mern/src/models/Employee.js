import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    _empid: { type: String, required: true, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    mobile: { type: String },
    address: { type: String },
    addressType: { type: String, enum: ['home', 'office', 'other'], default: 'home' },
    photoUrl: { type: String },
    remainingLeave: { type: Number, default: 20, min: 0 },
    active: { type: Boolean, default: true }
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Employee', employeeSchema);
