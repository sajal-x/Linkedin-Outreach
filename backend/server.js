/**
 * server.js — OutreachOS Backend
 *
 * Express server wrapped in http.createServer so WebSocket
 * shares the same port (4000).
 */

import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { setupWebSocket } from './websocket.js';
import { startPoller } from './jobs/poller.js';
import { startFollowupJob } from './jobs/followup.js';
import apiRoutes from './routes/api.js';

const app  = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 4000;

// ─── Middleware ─────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
}));
app.use(express.json());

// ─── API Routes ────────────────────────────────────────────────
app.use('/api', apiRoutes);

// ─── Root health check ────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    name:    'OutreachOS Backend',
    version: '1.0.0',
    status:  'running',
    ws:      `ws://localhost:${PORT}/ws`,
  });
});

// ─── Attach WebSocket ──────────────────────────────────────────
setupWebSocket(server);

// ─── Start jobs ────────────────────────────────────────────────
startPoller();
startFollowupJob();

// ─── Start server ──────────────────────────────────────────────
server.listen(PORT, () => {
  console.log('');
  console.log('  ┌──────────────────────────────────────────┐');
  console.log(`  │  🚀 AutoReach running on http://localhost:${PORT}  │`);
  console.log(`  │  🔌 WebSocket on  ws://localhost:${PORT}/ws   │`);
  console.log('  │  📡 Poller: standby (awaiting API)       │');
  console.log('  │  🔁 Follow-ups: active                   │');
  console.log('  └──────────────────────────────────────────┘');
  console.log('');
});

export default server;
