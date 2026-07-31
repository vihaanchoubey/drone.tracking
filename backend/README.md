# Backend - Drone Mission Planner

Express.js backend for the Drone Mission Planner application with MongoDB integration and real-time telemetry streaming via Socket.io.

## Features

- User authentication with JWT
- Mission management (CRUD operations)
- Real-time telemetry data streaming
- WebSocket-based live updates
- MongoDB data persistence

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file based on `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/drone-mission-planner
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:3000
```

## Running

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## Project Structure

```
backend/
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── middleware/      # Custom middleware
├── config/          # Configuration files
├── server.js        # Main server file
└── package.json
```

## API Routes

### Auth Routes (`/api/auth`)
- POST `/register` - Register new user
- POST `/login` - Login user

### Mission Routes (`/api/missions`)
- GET `/` - Get all missions for user
- GET `/:id` - Get specific mission
- POST `/` - Create new mission
- PUT `/:id` - Update mission
- DELETE `/:id` - Delete mission

### Telemetry Routes (`/api/telemetry`)
- GET `/mission/:missionId` - Get mission telemetry
- GET `/drone/:droneId/latest` - Get latest drone telemetry
- POST `/` - Create telemetry entry

### User Routes (`/api/users`)
- GET `/:userId` - Get user profile
- PUT `/:userId` - Update user profile

## Socket.io Events

### Listening Events
- `connection` - New client connection
- `start_mission` - Mission start event
- `telemetry_update` - Telemetry data received

### Broadcasting Events
- `mission_status` - Mission status updates
- `telemetry_data` - Real-time telemetry broadcast

## Database Models

### User
- Email-based authentication
- Role-based access (user, admin, operator)
- Profile information storage

### Mission
- Waypoint-based route planning
- Weather and drone information
- No-fly zone tracking
- Mission status tracking

### Telemetry
- Real-time GPS tracking
- Battery and signal monitoring
- Environmental sensor data
- Flight status logging

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ORM
- **socket.io**: Real-time communication
- **jwt**: Authentication tokens
- **bcryptjs**: Password hashing
- **cors**: Cross-origin requests
- **dotenv**: Environment configuration

## Development

- Uses `nodemon` for auto-restart on file changes
- RESTful API design
- WebSocket support for real-time updates
- Error handling middleware
- Input validation

## Notes

- MongoDB must be running locally or accessible via connection string
- JWT secret should be strong and kept secure
- CORS is configured to allow frontend requests
- Socket.io is configured for cross-origin connections

---

For more information, see the main [README.md](../README.md)
