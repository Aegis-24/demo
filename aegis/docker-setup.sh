#!/bin/bash

# Aegis Smart Threat Intelligence System - Docker Setup
# Easy deployment using Docker containers

set -e

echo "🐳 Setting up Aegis with Docker..."
echo ""

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker not found. Please install Docker first."
    echo "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose not found. Please install Docker Compose."
    echo "Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker found: $(docker --version)"
echo "✅ Docker Compose found: $(docker-compose --version)"
echo ""

# Create environment file if not exists
if [ ! -f .env ]; then
    echo "⚙️ Creating .env file..."
    cat > .env << EOF
# Aegis Environment Configuration
NEXT_PUBLIC_BACKEND_URL=http://localhost:8002
REDIS_URL=redis://redis:6379/0
GOOGLE_API_KEY=
GOOGLE_CLOUD_PROJECT=
AEGIS_SENSOR_TOPIC=aegis-events
AEGIS_SENSOR_SUBSCRIPTION=aegis-events-sub
EOF
    echo "✅ Created .env file"
fi

# Build and start services
echo "🏗️ Building and starting services..."
docker-compose up --build -d

echo ""
echo "⏳ Waiting for services to start..."
sleep 10

# Check service health
echo "🔍 Checking service health..."

# Check Redis
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is healthy"
else
    echo "❌ Redis is not responding"
fi

# Check Backend
if curl -s http://localhost:8002/health > /dev/null 2>&1; then
    echo "✅ Backend is healthy"
else
    echo "⚠️ Backend is starting up..."
fi

# Check AI Engine
if curl -s http://localhost:8001/health > /dev/null 2>&1; then
    echo "✅ AI Engine is healthy"
else
    echo "⚠️ AI Engine is starting up..."
fi

# Check Frontend
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Frontend is healthy"
else
    echo "⚠️ Frontend is starting up..."
fi

echo ""
echo "🎉 Aegis Smart Threat Intelligence System is ready!"
echo ""
echo "📱 Access Points:"
echo "   Main Dashboard: http://localhost:3000"
echo "   Phone Sensor: http://localhost:3000/sensor"
echo "   Backend API: http://localhost:8002"
echo "   AI Engine: http://localhost:8001"
echo ""
echo "📋 Useful Commands:"
echo "   View logs: docker-compose logs -f"
echo "   Stop services: docker-compose down"
echo "   Restart services: docker-compose restart"
echo "   View status: docker-compose ps"
echo ""
echo "📱 For mobile access, use your IP address:"
echo "   Phone Sensor: http://YOUR_IP:3000/sensor"
echo ""
echo "🔧 To stop all services, run:"
echo "   docker-compose down"
