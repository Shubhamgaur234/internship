import Joi from 'joi';

// ---------- LOGIN ----------
export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
      "string.empty": "Email cannot be empty"
    }),
  password: Joi.string()
    .required()
    .messages({
      "any.required": "Password is required",
      "string.empty": "Password cannot be empty"
    })
});

// ---------- SIGNUP ----------
export const signupSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
      "string.empty": "Email cannot be empty"
    }),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'employee').default('employee')
});

// ---------- EMPLOYEE UPDATE ----------
export const employeeUpdateSchema = Joi.object({
  name: Joi.string().min(3).max(50).optional(),
  email: Joi.string().email().optional(),
  mobile: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  address: Joi.string().optional(),
  addressType: Joi.string().valid('home', 'office').optional(),
  remainingLeave: Joi.number().integer().min(0).optional()
});

// ---------- PAGINATION ----------
export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().allow('').optional(),
  status: Joi.string().valid('all', 'active', 'inactive').default('all')
});

// ---------- LEAVE APPLY ----------
export const leaveApplySchema = Joi.object({
  startDate: Joi.string().required(),
  endDate: Joi.string().required(),
  reason: Joi.string().min(5).required()
}).custom((value, helpers) => {
  // Convert string dates to Date objects for validation
  const startDate = new Date(value.startDate);
  const endDate = new Date(value.endDate);
  
  if (isNaN(startDate.getTime())) {
    return helpers.error('any.invalid', { message: 'Invalid start date' });
  }
  
  if (isNaN(endDate.getTime())) {
    return helpers.error('any.invalid', { message: 'Invalid end date' });
  }
  
  if (endDate < startDate) {
    return helpers.error('any.invalid', { message: 'End date must be after start date' });
  }
  
  // Convert to Date objects for the service
  value.startDate = startDate;
  value.endDate = endDate;
  
  return value;
});
