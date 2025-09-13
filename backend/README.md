# Backend - User Management API

## Setup
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file (see `.env.example`) and set `MONGODB_URI`.
3. Start the server:
   ```bash
   npm run dev
   ```
4. API Base: `http://localhost:5000/api/users`

## Routes
- GET `/api/users` - list users
- GET `/api/users/:id` - get user
- POST `/api/users` - create user
- PUT `/api/users/:id` - update user
- DELETE `/api/users/:id` - delete user
