# EMS Frontend (React + Vite + Tailwind)

Pairs with the EMS backend to provide login, employees, profile, leave apply/list, and admin approvals.

## Setup
1. `cp .env.example .env`
2. Set `VITE_API_BASE` to your backend (`http://localhost:5000/api`).
3. `npm install`
4. `npm run dev`

## Notes
- JWT token is attached via Axios interceptor from storage (localStorage/sessionStorage).
- Role-based navigation & route protection included.
