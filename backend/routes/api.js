/**
 * routes/api.js — REST API routes
 *
 * Provides HTTP endpoints for the dashboard and manual actions.
 */

import { Router } from 'express';
import {
  getStats,
  getPipeline,
  getActivity,
  onConnectionSent,
  onConnectionAccepted,
  onDMSent,
  onReplyReceived,
  onDMFailed,
  resetDaily,
} from '../jobs/poller.js';
import { addToFollowupQueue, getFollowupQueue } from '../jobs/followup.js';

const router = Router();

// ─── GET endpoints ─────────────────────────────────────────────

router.get('/stats', (req, res) => {
  res.json(getStats());
});

router.get('/pipeline', (req, res) => {
  res.json(getPipeline());
});

router.get('/activity', (req, res) => {
  res.json(getActivity());
});

router.get('/followups', (req, res) => {
  res.json(getFollowupQueue());
});

router.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// ─── POST endpoints (manual triggers / Puppeteer API hooks) ────

router.post('/connection/sent', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  onConnectionSent(name);
  res.json({ success: true, stats: getStats() });
});

router.post('/connection/accepted', (req, res) => {
  const { name, headline } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  onConnectionAccepted(name, headline || '');
  res.json({ success: true, stats: getStats() });
});

router.post('/dm/sent', (req, res) => {
  const { lead, message } = req.body;
  if (!lead) return res.status(400).json({ error: 'lead is required' });
  onDMSent(lead, message || '');
  res.json({ success: true, stats: getStats() });
});

router.post('/dm/failed', (req, res) => {
  const { lead, reason } = req.body;
  if (!lead) return res.status(400).json({ error: 'lead is required' });
  onDMFailed(lead, reason || 'Unknown error');
  res.json({ success: true });
});

router.post('/reply/received', (req, res) => {
  const { lead, preview } = req.body;
  if (!lead) return res.status(400).json({ error: 'lead is required' });
  onReplyReceived(lead, preview || '');
  res.json({ success: true, stats: getStats() });
});

router.post('/followup/queue', (req, res) => {
  const { lead, delayDays } = req.body;
  if (!lead) return res.status(400).json({ error: 'lead is required' });
  addToFollowupQueue(lead, delayDays || 3);
  res.json({ success: true, queue: getFollowupQueue() });
});

router.post('/stats/reset-daily', (req, res) => {
  resetDaily();
  res.json({ success: true, stats: getStats() });
});

export default router;
