import Leave from '../models/Leave.js';

export const createLeave = (data) => Leave.create(data);
export const updateLeaveById = (id, data) => Leave.findByIdAndUpdate(id, data, { new: true });
export const findLeaveById = (id) => Leave.findById(id).populate({ path: 'employee', populate: { path: 'user', select: 'name email' } });

export const listLeaves = async ({ employeeId, role, page, pageSize, status, search }) => {
  const q = {};
  if (role === 'employee') q.employee = employeeId;
  if (status && status !== 'all') q.status = status;
  if (search) q.$text = { $search: search };

  const total = await Leave.countDocuments(q);
  const data = await Leave.find(q)
    .sort({ status: 1, appliedAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .populate({ path: 'employee', populate: { path: 'user', select: 'name email' } });

  return { data, total };
};
