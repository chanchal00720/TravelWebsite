# WanderLust — Multi-Page Travel Website

A full-stack travel website built with **React (Vite)** on the frontend and **Node.js (Express)** on the backend.

## Live Links (Vercel)
- **Frontend:** https://frontend-eta-nine-11.vercel.app
- **Backend API:** https://backend-mu-three-85.vercel.app
- **Backend Admin Panel:** https://backend-mu-three-85.vercel.app/admin

## Project Structure
```
TravelWebsite/
├── frontend/          # React + Vite multi-page travel website
│   ├── src/
│   │   ├── data/      # Seed destination, testimonial & FAQ data
│   │   ├── App.jsx    # Home, Destinations, Detail, About & Contact pages
│   │   ├── App.css    # Styling & responsive layouts
│   │   └── main.jsx
│   └── vite.config.js
├── backend/           # Express REST API & standalone Admin Panel
│   ├── admin/
│   │   └── index.html # Backend-only Admin dashboard (/admin)
│   ├── data/          # JSON storage (destinations, bookings, messages)
│   ├── server.js      # API routes & Vercel serverless export
│   └── vercel.json
└── render.yaml        # Optional Render Blueprint config
```

## API Endpoints
- `GET /api/health` — API health check
- `GET /api/destinations` — List destinations (supports `?category=` and `?search=`)
- `GET /api/destinations/:id` — Get a single destination
- `POST /api/destinations` — Add a new destination
- `PUT /api/destinations/:id` — Update a destination
- `DELETE /api/destinations/:id` — Delete a destination
- `GET /api/bookings` & `POST /api/bookings` — Manage booking inquiries
- `GET /api/contact` & `POST /api/contact` — Manage contact messages

## Run Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
Runs at `http://localhost:5000` (Admin Panel at `http://localhost:5000/admin`).

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`.
