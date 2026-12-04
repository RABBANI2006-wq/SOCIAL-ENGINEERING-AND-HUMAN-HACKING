# Social Engineering & Human Hacking: Detection and Awareness System (MERN)

React (Vite) + Node/Express + MongoDB + Socket.io. Educational project.

## Run it
1. Install Node.js 18 or newer. MongoDB is optional: without it the API stores data in memory.
2. In this folder run:
   npm run install-all
   copy server/.env.example to server/.env (only needed to change the port or MongoDB address)
   npm run dev
3. Open http://localhost:5173

## What is inside
- Dashboard: live stats, 5-step flow (Capture, Analyze, Detect, Alert, Protect), real-time threat chart and alert feed over WebSockets
- Analyzer: paste a message, the server scores it with rules in server/detector.js
- Simulation: 3D scenarios (fake IT call, CEO gift-card email, USB bait)
- IoT Sensors: live temperature and vibration with warnings that also raise alerts
- Quiz and Reports: results update the dashboard, reports are saved to MongoDB

## API
GET /api/stats, /api/alerts, /api/reports, /api/sensor
POST /api/analyze {text}, /api/reports {type,text}, /api/quiz {score,total}
POST /api/sensor {temperature,vibration}  (for ESP32, Arduino or Raspberry Pi hardware)

Alerts and sensor values are simulated until real devices post data. Figures are sample data, not official statistics.
