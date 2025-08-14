import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true, index: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String, required: true, trim: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    appliedAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

leaveSchema.index({ status: 1, appliedAt: -1 });
leaveSchema.index({ reason: 'text' });

export default mongoose.model('Leave', leaveSchema);
