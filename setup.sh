#!/bin/bash

# Task Scheduling Platform Setup Script

echo "🚀 Setting up Task Scheduling Platform..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create environment files if they don't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating backend environment file..."
    cp backend/env.example backend/.env
fi

if [ ! -f frontend/.env.local ]; then
    echo "📝 Creating frontend environment file..."
    cp frontend/env.local.example frontend/.env.local
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Start services with Docker Compose
echo "🐳 Starting services with Docker Compose..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Run database seeder
echo "🌱 Seeding database..."
cd backend
npm install
npm run seed
cd ..

echo "✅ Setup complete!"
echo ""
echo "🌐 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo ""
echo "🔐 Default credentials:"
echo "   Admin: admin@taskmanager.com / admin123"
echo "   Manager: manager@taskmanager.com / manager123"
echo "   User: user1@taskmanager.com / user123"
echo ""
echo "📚 For more information, see README.md"
