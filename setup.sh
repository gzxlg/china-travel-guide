#!/bin/bash

echo "🚀 Setting up China Travel Guide..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✓ Node.js version: $(node -v)"

# Setup backend
echo ""
echo "📦 Setting up backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your configuration"
fi

echo "Installing backend dependencies..."
npm install

# Setup frontend
echo ""
echo "📦 Setting up frontend..."
cd ../frontend

echo "Installing frontend dependencies..."
npm install

# Check MongoDB
echo ""
echo "🔍 Checking MongoDB..."
if command -v mongo &> /dev/null; then
    echo "✓ MongoDB is installed"
else
    echo "⚠️  MongoDB is not installed. Please install MongoDB 4+"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your database credentials"
echo "2. Start MongoDB: mongod"
echo "3. Start backend: cd backend && npm run dev"
echo "4. Start frontend: cd frontend && npm run dev"
echo "5. Open http://localhost:5173 in your browser"
echo ""
