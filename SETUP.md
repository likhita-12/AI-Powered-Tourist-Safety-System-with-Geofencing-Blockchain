# Quick Setup Guide

## Prerequisites
- Node.js v16+ installed
- MongoDB installed and running (or use MongoDB Atlas cloud)

## Step 1: Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tourist-safety
JWT_SECRET=your-secret-key-here
FRONTEND_URL=http://localhost:3000
```

Start MongoDB (if local):
```bash
# macOS
brew services start mongodb-community

# Or Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Start backend:
```bash
npm run dev
```

## Step 2: Frontend Setup

```bash
# From project root
cd tourist-safety-system
npm install
```

Create `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

## Step 3: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Testing the Application

1. Open http://localhost:3000
2. Navigate to Dashboard
3. Allow location permissions when prompted
4. The map should display your current location
5. Try the SOS button (10-second countdown)
6. Check Admin Panel for monitoring features

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in backend/.env
- Try: `mongosh` to test connection

### CORS Errors
- Ensure FRONTEND_URL in backend/.env matches your frontend URL
- Check that backend is running on port 5000

### Map Not Loading
- Check browser console for errors
- Ensure location permissions are granted
- Try refreshing the page

### API Errors
- Check backend console for errors
- Verify all environment variables are set
- Ensure MongoDB is connected

