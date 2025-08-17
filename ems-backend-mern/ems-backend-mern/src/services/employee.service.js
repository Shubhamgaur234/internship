import { BadRequest, Forbidden, NotFound } from '../utils/http.js';
import { createEmployee, deleteEmployeeById, findByUserId, findEmployeeById, listEmployees, updateEmployeeById } from '../repositories/employee.repository.js';
import { updateById as updateUserById } from '../repositories/user.repository.js';

export const getEmployeeById = async (id) => {
  const emp = await findEmployeeById(id);
  if (!emp) throw NotFound('Employee not found');
  return emp;
};

export const getEmployeeByUserId = async (userId) => {
  const emp = await findByUserId(userId);
  if (!emp) throw NotFound('Employee profile not found');
  return emp;
};

export const listAllEmployees = async (params) => listEmployees(params);

export const addEmployee = async (payload) => {
  const emp = await createEmployee(payload);
  return emp;
};

export const removeEmployee = async (id, requester) => {
  if (requester.role !== 'admin') throw Forbidden('Only admin can delete');
  const emp = await findEmployeeById(id);
  if (!emp) throw NotFound('Employee not found');
  await deleteEmployeeById(id);
  return { ok: true };
};

export const updateEmployee = async (id, payload, requester) => {
  const emp = await findEmployeeById(id);
  if (!emp) throw NotFound('Employee not found');

  if (requester.role === 'employee') {
    const self = await findByUserId(requester.id);
    if (!self || self._id.toString() !== emp._id.toString()) throw Forbidden('Cannot edit other employee');

    const allowed = ['mobile', 'address', 'addressType', 'photoUrl'];
    const filtered = Object.fromEntries(Object.entries(payload).filter(([k]) => allowed.includes(k)));
    return updateEmployeeById(id, filtered);
  }

  if (payload.name) await updateUserById(emp.user._id, { name: payload.name });
  return updateEmployeeById(id, payload);
};