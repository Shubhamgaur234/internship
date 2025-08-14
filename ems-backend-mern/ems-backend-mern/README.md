# EMS Backend (MERN)

Implements the Employee Management System backend per the PDF using Node.js, Express, MongoDB (Mongoose), and JWT.

## Quick Start
1. Copy `.env.example` → `.env` and set values.
2. `npm install`
3. `npm run dev`

## Seed an Admin
Use Mongo shell or Compass to insert an admin user:
```js
// in Mongo shell connected to your db
const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('admin123', 10);
db.users.insertOne({ email: 'admin@acme.com', name: 'Admin', password: hash, role: 'admin', enabled: true, created_at: new Date() });
```

## Endpoints
- `POST /api/auth/login` → { email, password } → returns { token, jti, exp, role, email }
- `POST /api/auth/logout` → blacklist current token
- `POST /api/auth/signup` (admin) → create User + Employee

- `GET /api/employees` (admin) → list with ?page=&pageSize=&search=&status=all|active|inactive
- `GET /api/employees/:id` → get employee by id
- `POST /api/employees` (admin) → add employee (signup)
- `PATCH /api/employees/:id` → update (admin full, employee self limited)
- `DELETE /api/employees/:id` (admin)

- `POST /api/leaves` → apply leave
- `GET /api/leaves` → list/search/filter
- `POST /api/leaves/:id/action` (admin) → approve/reject
```

## Notes
- JWT includes jti; logout uses blacklist.
- Indexes: User.email, Employee._empid, Leave(status+appliedAt, text on reason), BlacklistedToken.jti.
- Name stored in users for search; _empid in employees.
