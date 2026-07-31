# Frontend - Drone Mission Planner

React.js frontend for the Drone Mission Planner application with Tailwind CSS styling and Leaflet maps integration.

## Features

- User authentication UI
- Mission planning interface
- Interactive map with waypoint visualization
- Real-time telemetry display
- Dashboard with analytics
- Responsive design

## Installation

```bash
npm install
```

## Configuration

Create a `.env.local` file based on `.env.local.example`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running

Development mode:
```bash
npm start
```

Build for production:
```bash
npm run build
```

## Project Structure

```
frontend/
├── public/          # Static files
├── src/
│   ├── components/  # Reusable React components
│   ├── pages/       # Page components
│   ├── services/    # API client
│   ├── store/       # State management (Zustand)
│   ├── App.jsx      # Main app component
│   ├── index.jsx    # React entry point
│   └── index.css    # Global styles
├── tailwind.config.js
└── package.json
```

## Components

### Navbar
Navigation bar with user info and logout button

### MissionMap
Leaflet map component showing:
- Waypoints
- Flight route
- Drone current position
- No-fly zones

### TelemetryDisplay
Real-time telemetry metrics:
- Altitude, speed, battery
- GPS coordinates
- Signal strength
- Temperature, pressure
- Flight status

## Pages

### Auth
Login and signup page with form validation

### Dashboard
Overview of all missions with:
- Mission statistics
- Mission list with status
- Quick action links

### MissionPlanner
Create new missions with:
- Mission details form
- Waypoint management
- Map preview
- Drone selection

### MissionDetails
Mission details view with:
- Mission information
- Live telemetry updates
- Interactive map
- Flight history

## Services

### API Client (`services/api.js`)
Axios-based API client with:
- Authentication endpoints
- Mission CRUD operations
- Telemetry data retrieval
- User profile management
- Automatic token injection

## State Management

Using Zustand for global state:
- **authStore**: User authentication state
- Token persistence in localStorage
- User profile caching

## Technologies

- **React 18**: UI library
- **React Router**: Navigation
- **Tailwind CSS**: Styling
- **Leaflet**: Interactive maps
- **Socket.io-client**: Real-time updates
- **Axios**: HTTP client
- **Zustand**: State management
- **Chart.js**: Analytics charts

## Development

- ES6+ JavaScript
- Component-based architecture
- Real-time Socket.io updates
- Responsive mobile design
- Error handling and validation

## Build

```bash
npm run build
```

Creates optimized production build in `build/` directory.

## Environment Variables

| Variable | Description |
|----------|-------------|
| REACT_APP_API_URL | Backend API base URL |

---

For more information, see the main [README.md](../README.md)
