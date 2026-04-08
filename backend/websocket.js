/**
 * websocket.js — WebSocket server for real-time dashboard updates
 *
 * Attaches to the existing HTTP server. Broadcasts events to all
 * connected dashboard clients.
 */

import { WebSocketServer } from 'ws';
import { getStats, getPipeline, getActivity } from './jobs/poller.js';

// ─── Event types ───────────────────────────────────────────────
export const WS_EVENTS = {
  CONNECTED:        'system:connected',
  ACCEPT:           'linkedin:accept',
  CONNECTION_SENT:  'linkedin:connection_sent',
  CONNECTION_FAILED:'linkedin:connection_failed',
  DM_SENT:          'dm:sent',
  FOLLOWUP_SENT:    'dm:followup_sent',
  DM_FAILED:        'dm:failed',
  REPLY_RECEIVED:   'reply:received',
  POLL_START:       'system:poll_start',
  POLL_DONE:        'system:poll_done',
  STATS_UPDATE:     'stats:update',
  ERROR:            'system:error',
  PING:             'system:ping',
};

let wss = null;

// ─── Attach WebSocket server to HTTP server ────────────────────
export function setupWebSocket(server) {
  wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('🔌 Dashboard client connected');

    // Send full state snapshot on connect
    const snapshot = {
      stats:    getStats(),
      pipeline: getPipeline(),
      activity: getActivity(),
    };
    ws.send(JSON.stringify({ event: WS_EVENTS.CONNECTED, data: snapshot }));

    // Handle messages from client
    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString());
        if (msg.type === 'request:refresh') {
          const freshData = {
            stats:    getStats(),
            pipeline: getPipeline(),
            activity: getActivity(),
          };
          ws.send(JSON.stringify({ event: WS_EVENTS.CONNECTED, data: freshData }));
        }
      } catch (err) {
        console.error('[WS] Parse error:', err.message);
      }
    });

    ws.on('close', () => {
      console.log('🔌 Dashboard client disconnected');
    });
  });

  // Keepalive ping every 30s
  setInterval(() => {
    broadcast(WS_EVENTS.PING, { ts: new Date().toISOString() });
  }, 30000);

  console.log('🔌 WebSocket server ready at ws://localhost:' + (process.env.PORT || 4000) + '/ws');
}

// ─── Broadcast event to all connected clients ──────────────────
export function broadcast(event, data) {
  if (!wss) return;

  const message = JSON.stringify({ event, data });

  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(message);
    }
  });
}
