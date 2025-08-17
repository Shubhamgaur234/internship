import { employeeUpdateSchema, paginationSchema, signupSchema } from '../utils/validators.js';
import { getEmployeeById, getEmployeeByUserId, listAllEmployees, removeEmployee, updateEmployee } from '../services/employee.service.js';
import { login } from '../services/auth.service.js';

export const getMyProfile = async (req, res, next) => {
  try {
    // Get the employee profile for the current user
    const emp = await getEmployeeByUserId(req.user.id);
    res.json(emp);
  } catch (e) { next(e); }
};

export const getById = async (req, res, next) => {
  try {
    const emp = await getEmployeeById(req.params.id);
    res.json(emp);
  } catch (e) { next(e); }
};

export const list = async (req, res, next) => {
  try {
    const { value, error } = paginationSchema.validate(req.query);
    if (error) return next(error);
    const result = await listAllEmployees(value);
    res.json(result);
  } catch (e) { next(e); }
};

export const add = async (req, res, next) => {
  try {
    const { value, error } = signupSchema.validate(req.body);
    if (error) return next(error);
    const result = await login(value, req.user.id);
    res.status(201).json(result);
  } catch (e) { next(e); }
};

export const update = async (req, res, next) => {
  try {
    const { value, error } = employeeUpdateSchema.validate(req.body);
    if (error) return next(error);
    
    // Use the service layer which already has the security logic
    const result = await updateEmployee(req.params.id, value, req.user);
    res.json(result);
  } catch (e) { next(e); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await removeEmployee(req.params.id, req.user);
    res.json(result);
  } catch (e) { next(e); }
};