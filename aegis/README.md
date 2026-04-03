# Aegis Smart Threat Intelligence System

A comprehensive mobile threat detection platform with real-time camera analysis, IoT event simulation, and responsive dashboard.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher) OR **Docker** & **Docker Compose**
- **Python 3** (v3.8 or higher)
- **Redis** (v6 or higher)
- **Git**

### Option 1: Docker Setup (Easiest)
```bash
# Clone the repository
git clone https://github.com/aegis-24/demo.git
cd demo

# Run Docker setup
chmod +x docker-setup.sh
./docker-setup.sh

# System will be available at: http://localhost:3000
```

### Option 2: Automatic Setup (Recommended)
```bash
# Clone the repository
git clone https://github.com/aegis-24/demo.git
cd demo

# Run the automatic setup script
chmod +x setup-environment.sh
./setup-environment.sh

# Start all services
./start-dev.sh
```

### Manual Setup

#### 1. Frontend Setup
```bash
cd frontend
npm install
cd ..
```

#### 2. Backend Setup
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

#### 3. AI Engine Setup
```bash
cd ai-engine
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

#### 4. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit with your configuration
nano .env
```

## 🎮 Running the System

### Start All Services
```bash
./start-dev.sh
```

### Stop All Services
```bash
./stop-dev.sh
```

## 📱 Access Points

After starting the system, access the following:

### Desktop Access
- **Main Dashboard**: http://localhost:3000
- **Phone Sensor**: http://localhost:3000/sensor
- **Backend API**: http://localhost:8002
- **AI Engine**: http://localhost:8001

### Mobile Access
Replace `YOUR_IP` with your local IP address:
- **Phone Sensor**: http://YOUR_IP:3000/sensor
- **Main Dashboard**: http://YOUR_IP:3000

### Find Your IP
```bash
# On macOS/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# On Windows
ipconfig | findstr "IPv4"
```

## 🔧 Features

### Phone Sensor
- **Camera Streaming**: Real-time video capture from mobile devices
- **Frame Analysis**: Automatic object detection every 2 seconds
- **IoT Events**: Simulate security events (door, motion, crowd)
- **Mobile Optimized**: Responsive design for phone screens
- **Real-time Logging**: Live feedback and debugging information

### Backend Integration
- **WebSocket Updates**: Real-time dashboard updates
- **Frame Processing**: AI-powered object detection
- **Event Handling**: Security event simulation and processing
- **Device Registry**: Multi-device support

### Dashboard
- **Live Monitoring**: Real-time threat visualization
- **Alert Management**: Security incident tracking
- **Zone Monitoring**: Area-based threat detection
- **Historical Data**: Incident logging and analysis

## 🛠️ Development

### Project Structure
```
demo/
├── frontend/          # Next.js phone sensor app
│   ├── app/
│   │   ├── sensor/    # Mobile sensor page
│   │   └── layout.tsx # Main layout
│   ├── components/     # Reusable components
│   └── lib/          # Utilities and API
├── backend/           # FastAPI server
│   ├── alerts/        # Alert management
│   ├── fusion/        # Data fusion
│   └── main.py       # Main application
├── ai-engine/         # AI analysis engine
│   └── main.py       # AI processing
├── sensor-simulator/  # Standalone sensor
├── scripts/           # Demo and test scripts
├── start-dev.sh       # Environment startup
├── stop-dev.sh        # Environment shutdown
└── setup-environment.sh # Automatic setup
```

### Environment Variables
Key variables in `.env`:
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8002
REDIS_URL=redis://localhost:6379/0
GOOGLE_API_KEY=your_gemini_api_key
```

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find processes using ports
lsof -ti:3000,8001,8002,6379

# Kill processes
kill -9 $(lsof -ti:3000,8001,8002,6379)
```

#### Camera Not Working
- Ensure HTTPS is enabled for camera access
- Check browser permissions
- Use Chrome/Firefox for best compatibility

#### Backend Connection Issues
- Verify Redis is running: `redis-cli ping`
- Check backend logs: `tail -f .dev-logs/backend.log`
- Verify ports are accessible

### Health Checks
```bash
# Check backend
curl http://localhost:8002/health

# Check AI engine
curl http://localhost:8001/health

# Check Redis
redis-cli ping
```

## 📱 Mobile Usage

1. **Open on Phone**: Navigate to `http://YOUR_IP:3000/sensor`
2. **Trust Certificate**: Accept self-signed certificate for HTTPS
3. **Allow Camera**: Grant camera permissions when prompted
4. **Start Stream**: Click "Start Stream" to begin camera capture
5. **Send Events**: Use IoT buttons to simulate security events
6. **Monitor Logs**: Watch real-time feedback and debugging info

## 🔒 Security Notes

- **HTTPS Required**: Camera access needs secure context
- **Local Network**: System designed for local development
- **Certificate**: Self-signed certificate for development
- **Firewall**: Ensure ports 3000, 8001, 8002 are open

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review logs in `.dev-logs/` directory
3. Verify all prerequisites are installed
4. Ensure proper network configuration

---

**Aegis Smart Threat Intelligence System** - Real-time security monitoring for modern venues.
