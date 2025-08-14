import Employee from '../models/Employee.js';

export const createEmployee = (data) => Employee.create(data);
export const findEmployeeById = (id) => Employee.findById(id).populate('user', 'email name role enabled');
export const findByUserId = (userId) => Employee.findOne({ user: userId }).populate('user', 'email name role enabled');
export const updateEmployeeById = (id, data) => Employee.findByIdAndUpdate(id, data, { new: true }).populate('user', 'email name role enabled');
export const deleteEmployeeById = (id) => Employee.findByIdAndDelete(id);

export const listEmployees = async ({ page, pageSize, search, status }) => {
  const q = {};
  if (status === 'active') q.active = true;
  if (status === 'inactive') q.active = false;

  const pipeline = [
    { $match: q },
    { $lookup: { from: 'users', localField: 'user', foreignField: '_id', as: 'user' } },
    { $unwind: '$user' },
    ...(search ? [{ $match: { 'user.name': { $regex: search, $options: 'i' } } }] : []),
    { $sort: { 'user.name': 1 } },
    { $facet: {
        data: [ { $skip: (page - 1) * pageSize }, { $limit: pageSize } ],
        total: [ { $count: 'count' } ]
    } }
  ];
  const [res] = await Employee.aggregate(pipeline);
  const total = (res.total[0]?.count) || 0;
  return { data: res.data, total };
};
