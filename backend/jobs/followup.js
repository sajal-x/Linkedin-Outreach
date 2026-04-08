/**
 * jobs/followup.js — Follow-up DM job
 *
 * Sends follow-up messages to leads who haven't replied
 * after X days. Uses the Puppeteer API (to be provided).
 */

import { broadcast, WS_EVENTS } from '../websocket.js';
import { onFollowupSent, onError } from './poller.js';

// ─── Follow-up queue (placeholder) ─────────────────────────────
let followupQueue = [];

export function addToFollowupQueue(lead, delayDays = 3) {
  const sendAt = new Date();
  sendAt.setDate(sendAt.getDate() + delayDays);

  followupQueue.push({
    lead,
    sendAt: sendAt.toISOString(),
    status: 'pending',
  });

  console.log(`📋 Follow-up queued: ${lead} → sends on ${sendAt.toLocaleDateString()}`);
}

export function getFollowupQueue() {
  return [...followupQueue];
}

// ─── Process follow-ups (called on interval) ───────────────────
export async function processFollowups() {
  const now = new Date();
  const due = followupQueue.filter(
    (item) => item.status === 'pending' && new Date(item.sendAt) <= now
  );

  if (due.length === 0) return;

  console.log(`🔁 Processing ${due.length} follow-up(s)...`);

  for (const item of due) {
    try {
      // TODO: Call Puppeteer API to send the follow-up DM
      // await puppeteerApi.sendFollowup(item.lead);

      item.status = 'sent';
      onFollowupSent(item.lead);

      console.log(`  ✓ Follow-up sent to ${item.lead}`);
    } catch (err) {
      item.status = 'failed';
      onError(`Follow-up failed for ${item.lead}: ${err.message}`);
      broadcast(WS_EVENTS.ERROR, { message: err.message });

      console.log(`  ✗ Follow-up failed for ${item.lead}: ${err.message}`);
    }
  }

  // Clean up completed items
  followupQueue = followupQueue.filter((item) => item.status === 'pending');
}

// ─── Start follow-up checker ───────────────────────────────────
let followupInterval = null;

export function startFollowupJob() {
  const checkIntervalMs = 5 * 60 * 1000; // Check every 5 minutes

  console.log('🔁 Follow-up job ready (checks every 5 min)');

  followupInterval = setInterval(processFollowups, checkIntervalMs);
}

export function stopFollowupJob() {
  if (followupInterval) {
    clearInterval(followupInterval);
    followupInterval = null;
    console.log('🔁 Follow-up job stopped');
  }
}
