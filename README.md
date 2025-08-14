# Employee Management System (MERN) - Combined Package

This archive contains two folders:
- `ems-backend-mern/` — Node.js + Express + MongoDB backend
- `ems-frontend-react/` — React (Vite) frontend

**Important:** Real `.env` files containing secrets are NOT included. Each project contains a `.env.example` file with placeholder values. **Do not commit real .env files to version control.**

## Quick start

### Backend
1. `cd ems-backend-mern`
2. `npm install`
3. Copy `.env.example` -> `.env` and fill in real values (Mongo URI, JWT secret).
4. Seed admin (optional): `npm run seed:admin` (if present)
5. `npm run dev`

### Frontend
1. `cd ems-frontend-react`
2. `npm install`
3. Copy `.env.example` -> `.env` and set `VITE_API_BASE` (e.g. `http://localhost:5000/api`)
4. `npm run dev`

Login with seeded admin (if seeded):
- Email: `admin@ems.com`
- Password: `admin123`

If you need me to include a pre-generated JWT secret in `.env.example` or to create the seed script, tell me and I will update the package.
