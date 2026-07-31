# 🚁 Drone Mission Planner + Live Telemetry Dashboard

A full-stack aerospace IoT application combining real-time drone telemetry tracking, mission planning with GPS waypoints, and advanced analytics dashboard. This project demonstrates integration of modern web technologies with IoT systems.

## ✨ Features

### Core Features
- **User Authentication**: Secure login/signup with JWT tokens
- **Mission Planning**: Create and manage drone missions with GPS waypoints
- **Live Telemetry**: Real-time drone tracking (altitude, speed, battery, GPS)
- **Interactive Map**: Leaflet-based map with waypoint visualization
- **Flight Analytics**: Dashboard with mission history and statistics
- **Real-time Updates**: Socket.io for live data streaming

### Advanced Features
- Weather API integration
- No-fly zone detection
- AI route optimization (ready for implementation)
- Drone collision alerts (ready for implementation)
- Flight history and analytics
- Image/video upload support (ready for implementation)

## 🏗️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18, Tailwind CSS, Leaflet Maps |
| Backend | Node.js, Express.js, Socket.io |
| Database | MongoDB |
| Real-time | Socket.io |
| Maps | Leaflet / OpenStreetMap |
| Authentication | JWT + bcryptjs |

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
