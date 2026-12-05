// server.js

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const osUtils = require('os-utils');  // Renamed from os to osUtils
const cors = require('cors');

const app = express();
app.use(cors()); // Allow CORS for frontend requests

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:3000', // React frontend URL
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('Client connected');
  
  // Every 2 seconds, emit CPU and Memory data to client
  const interval = setInterval(() => {
    osUtils.cpuUsage((cpuUsage) => {
      const memoryUsage = 1 - osUtils.freememPercentage();
      const metric = {
        time: new Date().toLocaleTimeString(),
        cpu: (cpuUsage * 100).toFixed(2),   // CPU percentage
        memory: (memoryUsage * 100).toFixed(2) // Memory percentage
      };
      socket.emit('systemMetrics', metric);  // Send data to client
    });
  }, 2000); // Update every 2 seconds

  // When client disconnects, stop sending data
  socket.on('disconnect', () => {
    clearInterval(interval);
    console.log('Client disconnected');
  });
});

// Start server on port 5000
server.listen(5000, () => {
  console.log('Server running on port 5000');
});
