import { BadRequest, Forbidden, NotFound } from '../utils/http.js';
import { createLeave, listLeaves, updateLeaveById, findLeaveById } from '../repositories/leave.repository.js';
import { findEmployeeById, findByUserId, updateEmployeeById } from '../repositories/employee.repository.js';

const diffDays = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);
  if (e < s) return -1;
  const ms = e - s;
  return Math.floor(ms / (1000 * 60 * 60 * 24)) + 1;
};

export const applyLeave = async ({ startDate, endDate, reason }, requester) => {
  const emp = await findByUserId(requester.id);
  if (!emp) throw NotFound('Employee profile not found');

  const days = diffDays(startDate, endDate);
  if (days <= 0) throw BadRequest('Invalid date range');
  if (emp.remainingLeave < days) throw BadRequest('Not enough remaining leaves');

  const leave = await createLeave({ employee: emp._id, startDate, endDate, reason });
  return leave;
};

export const searchLeaves = async ({ page, pageSize, status = 'all', search = '' }, requester) => {
  const emp = requester.role === 'employee' ? await findByUserId(requester.id) : null;
  return listLeaves({ employeeId: emp?._id, role: requester.role, page, pageSize, status, search });
};

export const actOnLeave = async (leaveId, action, requester) => {
  if (requester.role !== 'admin') throw Forbidden('Only admin can approve/reject');
  const leave = await findLeaveById(leaveId);
  if (!leave) throw NotFound('Leave not found');
  if (leave.status !== 'pending') throw BadRequest('Leave already processed');

  if (!['approve', 'reject'].includes(action)) throw BadRequest('Invalid action');

  if (action === 'approve') {
    const days = diffDays(leave.startDate, leave.endDate);
    const emp = await findEmployeeById(leave.employee._id);
    if (emp.remainingLeave < days) throw BadRequest('Insufficient leave balance');
    await updateEmployeeById(emp._id, { remainingLeave: emp.remainingLeave - days });
    return updateLeaveById(leaveId, { status: 'approved' });
  } else {
    return updateLeaveById(leaveId, { status: 'rejected' });
  }
};
