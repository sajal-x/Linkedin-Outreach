/**
 * jobs/poller.js — LinkedIn polling job
 *
 * Maintains in-memory state for stats, pipeline, and activity.
 * When the Puppeteer API is connected, this will poll LinkedIn
 * and broadcast real-time events via WebSocket.
 *
 * For now: provides state management + simulated demo events.
 */

import { broadcast, WS_EVENTS } from '../websocket.js';

// ─── In-memory state ───────────────────────────────────────────
let stats = {
  connections_today: 0,
  total_accepted:    0,
  total_dms_sent:    0,
  total_replies:     0,
  reply_rate:        0,
  daily_limit:       parseInt(process.env.DAILY_CONNECTION_LIMIT) || 20,
};

let pipeline = {
  total:     0,
  connected: 0,
  dm_sent:   0,
  replied:   0,
  converted: 0,
};

let activity = [];
const MAX_ACTIVITY = 30;

// ─── State getters ─────────────────────────────────────────────
export function getStats()    { return { ...stats }; }
export function getPipeline() { return { ...pipeline }; }
export function getActivity() { return [...activity]; }

// ─── Update helpers ────────────────────────────────────────────
function pushActivity(item) {
  activity = [item, ...activity].slice(0, MAX_ACTIVITY);
}

function updateReplyRate() {
  stats.reply_rate = stats.total_dms_sent > 0
    ? Math.round((stats.total_replies / stats.total_dms_sent) * 100)
    : 0;
}

// ─── Actions (called by Puppeteer API integration later) ───────

export function onConnectionSent(name) {
  stats.connections_today += 1;
  pipeline.total += 1;

  const actItem = {
    id:     Date.now(),
    type:   'connection_sent',
    lead:   name,
    status: 'success',
    time:   new Date().toISOString(),
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.CONNECTION_SENT, { name });
  broadcast(WS_EVENTS.STATS_UPDATE, getStats());
}

export function onConnectionAccepted(name, headline) {
  stats.total_accepted += 1;
  pipeline.connected += 1;

  const actItem = {
    id:     Date.now(),
    type:   'accept',
    lead:   name,
    status: 'success',
    time:   new Date().toISOString(),
    meta:   headline,
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.ACCEPT, {
    name,
    headline,
    stats:    getStats(),
    pipeline: getPipeline(),
  });
}

export function onDMSent(lead, messagePreview) {
  stats.total_dms_sent += 1;
  pipeline.dm_sent += 1;

  const actItem = {
    id:     Date.now(),
    type:   'first_dm',
    lead,
    status: 'success',
    time:   new Date().toISOString(),
    meta:   messagePreview,
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.DM_SENT, {
    lead,
    message: messagePreview,
    stats:    getStats(),
    pipeline: getPipeline(),
    activity: actItem,
  });
}

export function onFollowupSent(lead) {
  stats.total_dms_sent += 1;

  const actItem = {
    id:     Date.now(),
    type:   'followup',
    lead,
    status: 'success',
    time:   new Date().toISOString(),
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.FOLLOWUP_SENT, { lead, stats: getStats() });
}

export function onReplyReceived(lead, preview) {
  stats.total_replies += 1;
  pipeline.replied += 1;
  updateReplyRate();

  const actItem = {
    id:     Date.now(),
    type:   'reply',
    lead,
    status: 'success',
    time:   new Date().toISOString(),
    meta:   preview,
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.REPLY_RECEIVED, { lead, preview });
  broadcast(WS_EVENTS.STATS_UPDATE, getStats());
}

export function onDMFailed(lead, reason) {
  const actItem = {
    id:     Date.now(),
    type:   'error',
    lead,
    status: 'error',
    time:   new Date().toISOString(),
    meta:   reason,
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.DM_FAILED, { lead, reason });
}

export function onError(message) {
  const actItem = {
    id:     Date.now(),
    type:   'error',
    lead:   'System',
    status: 'error',
    time:   new Date().toISOString(),
    meta:   message,
  };
  pushActivity(actItem);

  broadcast(WS_EVENTS.ERROR, { message });
}

// ─── Polling loop (placeholder for Puppeteer API) ──────────────
let pollInterval = null;

export function startPoller() {
  const intervalMs = parseInt(process.env.POLL_INTERVAL_MS) || 60000;

  console.log(`📡 Poller ready (interval: ${intervalMs / 1000}s)`);
  console.log('   → Waiting for Puppeteer API integration');
  console.log('   → Use REST endpoints to trigger actions manually');

  // The actual polling will be implemented when Puppeteer API is provided.
  // For now, the poller is in standby mode.
  // When the API is ready, uncomment this:
  //
  // pollInterval = setInterval(async () => {
  //   broadcast(WS_EVENTS.POLL_START, { action: 'Checking LinkedIn...' });
  //   try {
  //     // Call Puppeteer API here
  //     // Process results and call onConnectionAccepted, onDMSent, etc.
  //     broadcast(WS_EVENTS.POLL_DONE, { found: 0, new: 0 });
  //   } catch (err) {
  //     onError(err.message);
  //   }
  // }, intervalMs);
}

export function stopPoller() {
  if (pollInterval) {
    clearInterval(pollInterval);
    pollInterval = null;
    console.log('📡 Poller stopped');
  }
}

// ─── Reset daily stats (call at midnight or manually) ──────────
export function resetDaily() {
  stats.connections_today = 0;
  broadcast(WS_EVENTS.STATS_UPDATE, getStats());
  console.log('🔄 Daily stats reset');
}
