import { leaveApplySchema, paginationSchema } from '../utils/validators.js';
import { actOnLeave, applyLeave, searchLeaves } from '../services/leave.service.js';

export const apply = async (req, res, next) => {
  try {
    const { value, error } = leaveApplySchema.validate(req.body);
    if (error) return next(error);
    const leave = await applyLeave(value, req.user);
    res.status(201).json(leave);
  } catch (e) { next(e); }
};

export const list = async (req, res, next) => {
  try {
    const { value, error } = paginationSchema.keys({ status: paginationSchema.extract('status').valid('all', 'pending', 'approved', 'rejected') }).validate(req.query);
    if (error) return next(error);
    const result = await searchLeaves(value, req.user);
    res.json(result);
  } catch (e) { next(e); }
};

export const act = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { action } = req.body;
    const updated = await actOnLeave(id, action, req.user);
    res.json(updated);
  } catch (e) { next(e); }
};
