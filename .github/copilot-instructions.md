# Drone Mission Planner + Live Telemetry Dashboard

## Project Overview
A full-stack aerospace IoT application combining real-time drone telemetry tracking, mission planning with GPS waypoints, and analytics dashboard.

## Tech Stack
- **Frontend:** React 18, Tailwind CSS, Leaflet Maps
- **Backend:** Node.js, Express.js, Socket.io
- **Database:** MongoDB
- **Key Features:** User auth, mission planning, live telemetry, flight history, analytics

## Setup Progress

### Step 1: Project Structure ✓
- Backend: Node.js/Express with MongoDB integration
- Frontend: React with TypeScript and Tailwind CSS
- Real-time: Socket.io for live telemetry

### Step 2: Backend Setup
- Express server with routes for missions, telemetry, users
- MongoDB models for users, missions, telemetry data
- Socket.io events for live tracking

### Step 3: Frontend Setup
- React components for mission planner
- Map integration with Leaflet
- Dashboard for telemetry visualization

### Step 4: Documentation
- README with setup instructions
- API documentation
- Component documentation

## Getting Started

```bash
# Backend setup
cd backend
npm install
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
npm start
```

## Development Workflow
1. Backend runs on `http://localhost:5000`
2. Frontend runs on `http://localhost:3000`
3. Socket.io connects to backend for real-time updates
4. MongoDB connection via `.env` file

## Key Files
- Backend entry: `backend/server.js`
- Frontend entry: `frontend/src/index.jsx`
- Database models: `backend/models/`
- API routes: `backend/routes/`
- React components: `frontend/src/components/`
