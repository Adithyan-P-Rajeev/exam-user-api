# User Management API

Express + MongoDB MVC API with bcrypt password hashing and JWT authentication.

## Start

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Run `npm install`.
3. Run `npm run dev` (or `npm start`).

## Endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/users/register` | No | Register a user |
| POST | `/api/users/login` | No | Receive JWT |
| GET | `/api/users` | Bearer JWT | List users |
| GET | `/api/users/:id` | Bearer JWT | Get user |
| PUT | `/api/users/:id` | Bearer JWT | Update name, email, and/or password |
| DELETE | `/api/users/:id` | Bearer JWT | Delete user |

Use `Authorization: Bearer <token>` for protected endpoints. Password hashes are never returned.
