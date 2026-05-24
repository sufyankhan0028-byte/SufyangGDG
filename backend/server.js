const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const ReplayEngine = require('./services/replayEngine');

// Initialize Express app
const app = express();

// Apply middleware
app.use(cors());
app.use(express.json());

// Initialize HTTP server and Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for beginner-friendly local development
    methods: ['GET', 'POST']
  }
});

// Initialize Replay Engine with the Socket.io instance
const engine = new ReplayEngine(io);

// Basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'IPL Scout AI Backend is running.' });
});

// Endpoint to trigger a match restart manually
app.post('/api/replay/restart', (req, res) => {
  engine.reset();
  engine.start();
  res.json({ status: 'Success', message: 'Match simulation restarted.' });
});

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  // Automatically start the engine if it's not already playing
  if (!engine.isPlaying) {
    engine.start();
  } else {
    // If they connect mid-match, we could emit the current state here
    console.log(`[Socket.io] Engine is already running. Client joined mid-match.`);
  }

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    
    // Optionally pause or stop engine if no clients are connected
    if (io.engine.clientsCount === 0) {
      console.log('[Socket.io] All clients disconnected. Stopping engine.');
      engine.stop();
    }
  });
});

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🏏 IPL Scout AI Backend Server running!`);
  console.log(`📍 Port: ${PORT}`);
  console.log(`🔗 WebSocket: ws://localhost:${PORT}`);
  console.log(`===========================================`);
});
