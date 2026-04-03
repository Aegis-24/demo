#!/bin/bash

# Aegis Smart Threat Intelligence System - Environment Setup
# This script sets up the complete development environment

set -e

echo "🚀 Setting up Aegis Smart Threat Intelligence System..."
echo ""

# Check system requirements
echo "📋 Checking system requirements..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Installing Node.js..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install node
    else
        curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
        sudo apt-get install -y nodejs
    fi
else
    echo "✅ Node.js found: $(node --version)"
fi

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 not found. Installing Python..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install python3
    else
        sudo apt-get update && sudo apt-get install -y python3 python3-pip
    fi
else
    echo "✅ Python 3 found: $(python3 --version)"
fi

# Check Redis
if ! command -v redis-server &> /dev/null; then
    echo "❌ Redis not found. Installing Redis..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install redis
    else
        sudo apt-get update && sudo apt-get install -y redis-server
    fi
else
    echo "✅ Redis found: $(redis-server --version)"
fi

echo ""
echo "📦 Installing dependencies..."

# Setup Frontend
echo "🌐 Setting up Frontend..."
cd frontend
npm install
cd ..

# Setup Backend
echo "🔧 Setting up Backend..."
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd ..

# Setup AI Engine
echo "🤖 Setting up AI Engine..."
cd ai-engine
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd ..

# Create environment file
echo "⚙️ Creating environment configuration..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file from template"
    echo "📝 Please edit .env file with your configuration"
fi

# Make scripts executable
echo "🔐 Making scripts executable..."
chmod +x start-dev.sh
chmod +x stop-dev.sh

echo ""
echo "🎉 Environment setup completed!"
echo ""
echo "🚀 To start the system, run:"
echo "   ./start-dev.sh"
echo ""
echo "🛑 To stop the system, run:"
echo "   ./stop-dev.sh"
echo ""
echo "📱 Access points after starting:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8002"
echo "   AI Engine: http://localhost:8001"
echo "   Phone Sensor: http://localhost:3000/sensor"
echo ""
echo "📋 For mobile access, use your IP address:"
echo "   Phone Sensor: http://YOUR_IP:3000/sensor"
