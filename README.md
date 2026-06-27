# Tourist Safety Monitoring System

A comprehensive tourist safety system built with React, Node.js, MongoDB, and real-time location tracking features.

## Features

- 🗺️ **Real-time Location Tracking** - GPS-based location monitoring with interactive maps
- 🤖 **AI-Powered Risk Assessment** - Intelligent safety analysis based on multiple factors
- 🔗 **Blockchain Digital ID** - Secure, tamper-proof identity verification
- 🚨 **Emergency SOS System** - One-touch emergency alert with location sharing
- 📊 **Admin Dashboard** - Real-time monitoring and analytics for administrators
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Leaflet (Maps)
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.io (Real-time updates)
- JWT Authentication
- bcryptjs (Password hashing)

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tourist-safety
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

4. Start MongoDB (if running locally):
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the project root:
```bash
cd tourist-safety-system
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
tourist-safety-system/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── package.json
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tourists
- `GET /api/tourists/profile` - Get user profile
- `PUT /api/tourists/profile` - Update profile
- `GET /api/tourists/location` - Get current location
- `POST /api/tourists/location` - Update location

### Locations
- `GET /api/locations/active` - Get all active locations
- `POST /api/locations/assess-risk` - Assess risk for location

### Incidents
- `POST /api/incidents/sos` - Trigger SOS alert
- `GET /api/incidents/my-incidents` - Get user incidents
- `GET /api/incidents/all` - Get all incidents (admin)
- `PUT /api/incidents/:id/status` - Update incident status

### Admin
- `GET /api/admin/tourists` - Get all tourists
- `GET /api/admin/analytics` - Get analytics data

### Contact
- `POST /api/contact/submit` - Submit contact form

## Usage

1. **Register/Login**: Create an account or login to access the dashboard
2. **Dashboard**: View your location, risk assessment, and blockchain ID
3. **Emergency SOS**: Press the SOS button in case of emergency (10-second countdown)
4. **Admin Panel**: Access admin features to monitor all tourists and incidents

## Development

### Running in Development Mode

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
npm run dev
```

### Building for Production

Frontend:
```bash
npm run build
```

Backend:
```bash
npm start
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## Notes

- The map uses OpenStreetMap tiles (free, no API key required)
- Location tracking requires browser geolocation permissions
- SOS alerts are sent to the backend and can be configured to notify emergency services
- Risk assessment uses simulated AI algorithms (can be replaced with real AI services)

## License

MIT License

