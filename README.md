# �️ AeroStack Mission Control

AeroStack is a polished drone operations console with a dashboard, mission planner, live telemetry status, analytics, flight logs, and an interactive map for mission route visualization.

## ✨ Included Features

- Dashboard with mission stats and telemetry cards
- Mission planner for creating new drone missions
- Interactive Leaflet map with route preview and no-fly zones
- Live status panel for altitude, speed, GPS, battery, and signal
- Analytics charts for altitude and battery trends
- Flight log timeline
- Local persistence so the experience works immediately in the browser

## 🛠️ Tech Stack

- Frontend: React, Tailwind CSS, Leaflet, Chart.js
- Backend: Node.js, Express, Socket.io
- Storage: MongoDB-ready API layer plus local demo persistence

## ▶️ Run Locally

### Frontend
```bash
cd frontend
npm install
npm start
```

Open http://localhost:3001

### Backend
```bash
cd backend
npm install
npm run dev
```

## 📦 GitHub Notes

This project is ready to be pushed to GitHub and used as a portfolio project.

## 📋 Project Structure

```
drone/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Mission.js
│   │   └── Telemetry.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── missions.js
│   │   ├── telemetry.js
│   │   └── users.js
│   ├── config/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MissionMap.jsx
│   │   │   └── TelemetryDisplay.jsx
│   │   ├── pages/
│   │   │   ├── Auth.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MissionPlanner.jsx
│   │   │   └── MissionDetails.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── store/
│   │   │   └── authStore.js
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or cloud)

### Backend Setup

```bash
cd backend

# Create .env file
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

Backend runs on: `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Create .env file
cp .env.local.example .env.local

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs on: `http://localhost:3000`

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/drone-mission-planner
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:3000
OPENWEATHERMAP_API_KEY=your_api_key_here
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Missions
- `GET /api/missions?userId=<id>` - Get user's missions
- `GET /api/missions/<id>` - Get mission details
- `POST /api/missions` - Create new mission
- `PUT /api/missions/<id>` - Update mission
- `DELETE /api/missions/<id>` - Delete mission

### Telemetry
- `GET /api/telemetry/mission/<missionId>` - Get mission telemetry
- `GET /api/telemetry/drone/<droneId>/latest` - Get latest drone telemetry
- `POST /api/telemetry` - Submit telemetry data

### Users
- `GET /api/users/<userId>` - Get user profile
- `PUT /api/users/<userId>` - Update user profile

## 🔌 Socket.io Events

### Client Events
- `start_mission` - Start a mission
- `telemetry_update` - Send telemetry data

### Server Events
- `mission_status` - Mission status update
- `telemetry_data` - Real-time telemetry broadcast

## 🎯 Database Models

### User
- name, email, password (hashed)
- phone, organization, role
- profileImage, timestamps

### Mission
- title, description, userId
- status (planning/active/completed/cancelled)
- waypoints (array with lat, lng, altitude)
- drone info, weather data
- no-fly zones, timestamps

### Telemetry
- missionId, droneId, timestamp
- location (lat, lng, altitude)
- speed, heading, battery
- signal strength, temperature, satellites
- status, error codes

## 🛣️ Development Workflow

1. **Backend Development**
   - Routes handle HTTP requests
   - Socket.io for real-time updates
   - MongoDB for persistence
   - JWT for authentication

2. **Frontend Development**
   - React components for UI
   - Zustand for state management
   - Leaflet for maps
   - Axios for API calls

3. **Real-time Features**
   - Socket.io connection in `MissionDetails.jsx`
   - Telemetry broadcast to all connected clients
   - Live map updates

## 📈 Next Steps

- [ ] Implement weather API integration
- [ ] Add no-fly zone polygon detection
- [ ] AI route optimization
- [ ] Collision detection system
- [ ] File upload for drone images/videos
- [ ] Advanced analytics charts
- [ ] Mobile app (React Native)
- [ ] Drone simulator for testing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

Created as a portfolio project showcasing full-stack development with IoT systems.

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ for Drone Enthusiasts & Developers**
