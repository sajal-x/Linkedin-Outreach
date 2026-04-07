'use client';

/**
 * hooks/useAutoReachWS.js
 *
 * Single hook that manages the WebSocket connection to the backend.
 * Handles: connect, reconnect, all event types, state updates.
 *
 * Usage:
 *   const { stats, pipeline, activity, status, isPolling } = useAutoReachWS()
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000/ws';

const INITIAL_STATS = {
  connections_today: 0,
  total_accepted:    0,
  total_dms_sent:    0,
  total_replies:     0,
  reply_rate:        0,
  daily_limit:       20,
};

const INITIAL_PIPELINE = {
  total:     0,
  connected: 0,
  dm_sent:   0,
  replied:   0,
  converted: 0,
};

export function useAutoReachWS() {
  const [status, setStatus]     = useState('connecting'); // 'connecting' | 'connected' | 'disconnected' | 'error'
  const [stats, setStats]       = useState(INITIAL_STATS);
  const [pipeline, setPipeline] = useState(INITIAL_PIPELINE);
  const [activity, setActivity] = useState([]);
  const [isPolling, setIsPolling] = useState(false);
  const [lastEvent, setLastEvent] = useState(null);

  const wsRef          = useRef(null);
  const reconnectTimer = useRef(null);
  const reconnectDelay = useRef(2000);

  // ─── Push new activity item to feed (max 30) ──────────────────
  const pushActivity = useCallback((item) => {
    setActivity(prev => [item, ...prev].slice(0, 30));
  }, []);

  // ─── Handle every incoming WS message ────────────────────────
  const handleMessage = useCallback((event, data) => {
    setLastEvent({ event, data, ts: new Date() });

    switch (event) {

      // ── Initial state snapshot on connect ──────────────────
      case 'system:connected':
        if (data.stats)    setStats(s    => ({ ...s, ...data.stats }));
        if (data.pipeline) setPipeline(p => ({ ...p, ...data.pipeline }));
        if (data.activity) setActivity(data.activity);
        break;

      // ── LinkedIn accepted a connection ──────────────────────
      case 'linkedin:accept':
        if (data.stats)    setStats(s    => ({ ...s, ...data.stats }));
        if (data.pipeline) setPipeline(p => ({ ...p, ...data.pipeline }));
        pushActivity({
          id:     Date.now(),
          type:   'accept',
          lead:   data.name,
          status: 'success',
          time:   new Date().toISOString(),
          meta:   data.headline,
        });
        break;

      // ── Connection request sent ─────────────────────────────
      case 'linkedin:connection_sent':
        setStats(s => ({
          ...s,
          connections_today: (s.connections_today || 0) + 1,
        }));
        pushActivity({
          id:   Date.now(),
          type: 'connection_sent',
          lead: data.name,
          status: 'success',
          time: new Date().toISOString(),
        });
        break;

      // ── DM sent ────────────────────────────────────────────
      case 'dm:sent':
        if (data.stats)    setStats(s    => ({ ...s, ...data.stats }));
        if (data.pipeline) setPipeline(p => ({ ...p, ...data.pipeline }));
        if (data.activity) pushActivity(data.activity);
        break;

      // ── Follow-up sent ─────────────────────────────────────
      case 'dm:followup_sent':
        if (data.stats)    setStats(s    => ({ ...s, ...data.stats }));
        pushActivity({
          id:   Date.now(),
          type: 'followup',
          lead: data.lead,
          status: 'success',
          time: new Date().toISOString(),
        });
        break;

      // ── DM failed ──────────────────────────────────────────
      case 'dm:failed':
      case 'linkedin:connection_failed':
        pushActivity({
          id:     Date.now(),
          type:   'error',
          lead:   data.lead || data.name || 'Unknown',
          status: 'error',
          time:   new Date().toISOString(),
          meta:   data.reason || data.message,
        });
        break;

      // ── Reply received ─────────────────────────────────────
      case 'reply:received':
        setStats(s => ({
          ...s,
          total_replies: (s.total_replies || 0) + 1,
          reply_rate: s.total_dms_sent > 0
            ? Math.round(((s.total_replies + 1) / s.total_dms_sent) * 100) : 0,
        }));
        setPipeline(p => ({ ...p, replied: (p.replied || 0) + 1 }));
        pushActivity({
          id:   Date.now(),
          type: 'reply',
          lead: data.lead,
          status: 'success',
          time: new Date().toISOString(),
          meta: data.preview,
        });
        break;

      // ── Poll events ────────────────────────────────────────
      case 'system:poll_start':
        setIsPolling(true);
        break;

      case 'system:poll_done':
        setIsPolling(false);
        break;

      // ── Stats update (generic) ─────────────────────────────
      case 'stats:update':
        setStats(s => ({ ...s, ...data }));
        break;

      // ── System error ───────────────────────────────────────
      case 'system:error':
        setIsPolling(false);
        pushActivity({
          id:     Date.now(),
          type:   'error',
          lead:   'System',
          status: 'error',
          time:   new Date().toISOString(),
          meta:   data.message,
        });
        break;

      // ── Ping (keepalive, ignore) ───────────────────────────
      case 'system:ping':
        break;

      default:
        console.log('[WS] Unhandled event:', event);
    }
  }, [pushActivity]);

  // ─── Connect / reconnect logic ────────────────────────────────
  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setStatus('connecting');
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      setStatus('connected');
      reconnectDelay.current = 2000; // reset backoff
      console.log('[WS] Connected to AutoReach backend');
    };

    ws.onmessage = (e) => {
      try {
        const { event, data } = JSON.parse(e.data);
        handleMessage(event, data);
      } catch (err) {
        console.error('[WS] Parse error:', err);
      }
    };

    ws.onclose = () => {
      setStatus('disconnected');
      setIsPolling(false);
      // Exponential backoff reconnect (max 30s)
      reconnectTimer.current = setTimeout(() => {
        reconnectDelay.current = Math.min(reconnectDelay.current * 1.5, 30000);
        connect();
      }, reconnectDelay.current);
    };

    ws.onerror = () => {
      setStatus('error');
      ws.close();
    };
  }, [handleMessage]);

  // ─── Manually request refresh ─────────────────────────────────
  const requestRefresh = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'request:refresh' }));
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      clearTimeout(reconnectTimer.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return {
    status,      // 'connecting' | 'connected' | 'disconnected' | 'error'
    stats,       // { connections_today, total_accepted, total_dms_sent, total_replies, reply_rate, daily_limit }
    pipeline,    // { total, connected, dm_sent, replied, converted }
    activity,    // [{ id, type, lead, status, time, meta }]
    isPolling,   // boolean — true while LinkedIn poll is running
    lastEvent,   // last raw event for debugging
    requestRefresh,
  };
}
