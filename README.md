# Smart City Management System

Production-style full-stack web app for city administration and citizen engagement.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Realtime: Socket.io
- Maps: Leaflet/OpenStreetMap
- Charts: Chart.js
- Uploads: Local uploads or Cloudinary (optional)
- Email notifications: Nodemailer (optional)

## Features Implemented

- Role-based auth (`admin`, `user`) with secure signup/login
- Admin controls:
  - City information management
  - Service management
  - Infrastructure management
  - Issue status updates
  - Dashboard analytics charts
- User capabilities:
  - View dashboard and complaint statuses
  - Report issues with image and location
  - Track issue status in realtime
  - Submit service feedback
- AI-like suggestion categorization for issues/feedback (rule-based NLP)
- RESTful modular API with validation and centralized error handling
- Seed script with realistic dummy data
- Deployment-ready env setup

---

## Project Structure

```
FINAL FSAD PROJECT/
  client/   # React frontend
  server/   # Express backend
  README.md
```

## Backend Setup (`server`)

1. Install dependencies:

```bash
cd server
npm install
```

2. Configure environment:
- Copy `server/.env.example` to `server/.env`
- Update values (`MONGO_URI`, `JWT_SECRET`, etc.)

3. Seed dummy data:

```bash
npm run seed
```

4. Start backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## Frontend Setup (`client`)

1. Install dependencies:

```bash
cd client
npm install
```

2. Configure environment:
- Copy `client/.env.example` to `client/.env`

3. Start frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Seeded Login Credentials

- Admin:
  - Email: `admin@smartcity.com`
  - Password: `Admin@123`
- User:
  - Email: `user@smartcity.com`
  - Password: `User@123`

## Key API Routes

- Auth:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `GET /api/auth/me`
- City:
  - `GET /api/city`
  - `PUT /api/city` (admin)
- Services:
  - `GET /api/services`
  - `POST /api/services` (admin)
  - `PUT /api/services/:id` (admin)
  - `DELETE /api/services/:id` (admin)
- Infrastructure:
  - `GET /api/infrastructure`
  - `POST /api/infrastructure` (admin)
  - `PUT /api/infrastructure/:id` (admin)
  - `DELETE /api/infrastructure/:id` (admin)
- Issues:
  - `GET /api/issues` (auth; admin sees all, users see own)
  - `POST /api/issues` (auth; multipart image supported)
  - `GET /api/issues/:id` (auth)
  - `PUT /api/issues/:id/status` (admin)
  - `DELETE /api/issues/:id` (owner/admin)
- Feedback:
  - `GET /api/feedback`
  - `POST /api/feedback` (auth)
- Analytics:
  - `GET /api/analytics/dashboard` (admin)

## Deployment Notes

### Backend (Render / Node Host)
- Deploy `server/`
- Set environment variables from `server/.env.example`
- Ensure MongoDB network access is enabled

### Frontend (Vercel / Netlify)
- Deploy `client/`
- Set:
  - `VITE_API_URL=https://your-backend-domain/api`
  - `VITE_SOCKET_URL=https://your-backend-domain`

## Optional Integrations

- **Cloudinary**: configure env vars to store issue images in cloud
- **SMTP**: configure mail vars to notify users on issue status updates

## Notes

- The frontend bundle currently warns about chunk size due maps/charts libraries. This is expected and can be optimized later with route-level code splitting.

