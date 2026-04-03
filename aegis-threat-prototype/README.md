# Aegis Smart Threat Intelligence Prototype

Working prototype website based on the blueprint. **Fully self-contained, no dependencies. Just open in browser.**

## Quick Demo (5 minutes)
1. Open `index.html` → See live dashboard with simulated camera feeds.
2. Click simulator buttons (Loitering, Door, Crowd, Audio) → Watch threat score rise, alerts appear, "Gemini" analysis update.
3. Open `sensor.html` on phone or laptop and tap `Start Stream` → Real camera/mic + IoT simulator buttons.

## Features Implemented from Blueprint
- ✅ **Dashboard**: Camera grid, alert queue, threat meter, Gemini mock.
- ✅ **Threat Scorer**: Weighted multi-signal formula (camera 40%, audio 25%, etc.) + zone multipliers.
- ✅ **Sensor Node**: `sensor.html` uses getUserMedia for real camera/audio.
- ✅ **Alert Intelligence**: Priority ranking, dedup simulation, levels (Critical/Medium/Low).
- ✅ **Demo Simulator**: Buttons trigger exact scenarios from blueprint.

## Run
```
open aegis-threat-prototype/index.html
open aegis-threat-prototype/sensor.html
```

## Next Steps (Production)
- Replace sim with real YOLOv8/FastAPI backend.
- Add WebSocket for real-time.
- Deploy to Vercel/Netlify.
