# Quick Start Guide

Get your China Travel Guide application running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- Node.js 16+ installed
- MongoDB installed and running
- npm or yarn package manager

## Quick Setup

### Option 1: Using the setup script (Linux/macOS)

```bash
# Make the script executable
chmod +x setup.sh

# Run the setup script
./setup.sh
```

### Option 2: Manual setup

#### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

#### 2. Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` file:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/china_travel_guide
JWT_SECRET=your_secret_key_here
```

#### 3. Start MongoDB

```bash
# macOS/Linux
mongod

# Windows (run as administrator)
net start MongoDB

# Or use MongoDB Compass to start the service
```

#### 4. Seed Database

```bash
cd backend
npm run seed
```

This will populate your database with sample data for:
- Practical guides
- Travel destinations
- Payment guides
- Transport guides

#### 5. Start the Application

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

#### 6. Access the Application

Open your browser and visit:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Health**: http://localhost:3000/api/health

## Verify Installation

### Check Backend

Visit http://localhost:3000/api/health

You should see:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 10.5
}
```

### Check Frontend

Visit http://localhost:5173

You should see the homepage with:
- Welcome message
- Feature cards
- Popular destinations

### Check Database

```bash
# Connect to MongoDB
mongo

# Switch to database
use china_travel_guide

# Check collections
show collections

# Count documents
db.guides.countDocuments()
db.travels.countDocuments()
db.payments.countDocuments()
db.transports.countDocuments()
```

## Common Issues

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### MongoDB Connection Failed

**Error**: `MongoDB connection error`

**Solution**:
1. Ensure MongoDB is running: `mongod`
2. Check MongoDB port: Default is 27017
3. Verify connection string in `.env`

### Frontend Can't Connect to Backend

**Error**: `Network Error` in browser console

**Solution**:
1. Ensure backend is running on port 3000
2. Check CORS settings in backend
3. Verify API base URL in frontend

### No Data Showing

**Solution**:
1. Run database seed: `npm run seed`
2. Check MongoDB collections
3. Verify API responses

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- Frontend: Vite automatically reloads on file changes
- Backend: Nodemon restarts server on file changes

### Debugging

**Backend**:
```bash
# Add console.log statements
# Check terminal output
# Use Node.js debugger
```

**Frontend**:
```bash
# Use browser DevTools
# Check Vue DevTools extension
# Console.log in components
```

### API Testing

Use tools like:
- Postman
- Insomnia
- curl

Example:
```bash
# Get all guides
curl http://localhost:3000/api/guides

# Get travel destinations
curl http://localhost:3000/api/travel
```

## Next Steps

1. Explore the application
2. Check out the API documentation: `docs/API.md`
3. Read deployment guide: `docs/DEPLOYMENT.md`
4. Start customizing for your needs

## Need Help?

- Check the documentation in `docs/` folder
- Review the code comments
- Create an issue on GitHub

Happy coding! 🚀
