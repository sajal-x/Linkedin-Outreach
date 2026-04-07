'use client';

import { useEffect } from 'react';
import { useAutoReachWS } from '../../hooks/useAutoReachWS';
import { StatCard }       from '../../components/dashboard/StatCard';
import { ActivityFeed }   from '../../components/dashboard/ActivityFeed';
import { PipelineFunnel } from '../../components/dashboard/PipelineFunnel';
import { WSStatusBar }    from '../../components/dashboard/WSStatusBar';

// ─── Inject fonts + keyframes globally ──────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #080B14;
    color: #E2E8F0;
    font-family: 'JetBrains Mono', monospace;
    min-height: 100vh;
  }

  /* Animated dot grid background */
  .bg-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image: radial-gradient(circle, #1E2D40 1px, transparent 1px);
    background-size: 24px 24px;
    animation: gridDrift 60s linear infinite;
    opacity: 0.5;
  }

  @keyframes gridDrift   { from { background-position: 0 0; } to { background-position: 0 -480px; } }
  @keyframes fadeUp      { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes dotPulse    { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.7; } }
  @keyframes breathe     { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
  @keyframes barFill     { from { width: 0%; } }

  ::-webkit-scrollbar       { width: 4px; }
  ::-webkit-scrollbar-track { background: #0D1117; }
  ::-webkit-scrollbar-thumb { background: #1E2D40; border-radius: 2px; }
`;

export default function DashboardPage() {
  const {
    status,
    stats,
    pipeline,
    activity,
    isPolling,
    lastEvent,
    requestRefresh,
  } = useAutoReachWS();

  // Inject global styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = GLOBAL_STYLES;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const progressPct = stats.daily_limit > 0
    ? Math.round((stats.connections_today / stats.daily_limit) * 100)
    : 0;

  return (
    <>
      <div className="bg-grid" />
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* ── Top bar ─────────────────────────────────────────── */}
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '16px 28px',
          borderBottom:   '1px solid #1E2D40',
          background:     '#080B1499',
          backdropFilter: 'blur(12px)',
          position:       'sticky',
          top:            0,
          zIndex:         10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #7B61FF, #00D4FF)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '14px', color: '#fff',
              boxShadow: '0 0 16px #7B61FF55',
            }}>AR</div>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: '#E2E8F0' }}>
                AutoReach
              </div>
              <div style={{ fontSize: '11px', color: '#334155' }}>Dashboard</div>
            </div>
          </div>

          <LiveClock />
        </div>

        {/* ── WS status bar ───────────────────────────────────── */}
        <WSStatusBar
          status={status}
          isPolling={isPolling}
          onRefresh={requestRefresh}
          lastEvent={lastEvent}
        />

        {/* ── Main content ────────────────────────────────────── */}
        <div style={{ flex: 1, padding: '24px 28px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}>

          {/* Page title */}
          <div style={{ marginBottom: '24px', animation: 'fadeUp 0.5s ease' }}>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '22px', fontWeight: 700, color: '#E2E8F0', marginBottom: '4px' }}>
              Overview
            </h1>
            <p style={{ fontSize: '12px', color: '#64748B' }}>
              Real-time LinkedIn outreach metrics
            </p>
          </div>

          {/* ── Stat cards ──────────────────────────────────────── */}
          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap:                 '16px',
            marginBottom:        '24px',
          }}>
            {[
              {
                label:    'Connections Today',
                value:    stats.connections_today,
                subLabel: `${stats.connections_today} of ${stats.daily_limit} daily limit`,
                icon:     '📤',
                color:    '#00D4FF',
                progress: progressPct,
                delay:    '0s',
              },
              {
                label:    'Total Accepted',
                value:    stats.total_accepted,
                subLabel: 'All time',
                icon:     '🔗',
                color:    '#7B61FF',
                delay:    '0.08s',
              },
              {
                label:    'DMs Sent',
                value:    stats.total_dms_sent,
                subLabel: 'First DMs + follow-ups',
                icon:     '📨',
                color:    '#FFD93D',
                delay:    '0.16s',
              },
              {
                label:    'Reply Rate',
                value:    `${stats.reply_rate}%`,
                subLabel: `${stats.total_replies} replies`,
                icon:     '💬',
                color:    '#00FFC2',
                delay:    '0.24s',
              },
            ].map((card, i) => (
              <div key={i} style={{ animation: `fadeUp 0.5s ${card.delay} ease both` }}>
                <StatCard {...card} />
              </div>
            ))}
          </div>

          {/* ── Activity feed + Pipeline ─────────────────────────── */}
          <div style={{
            display:             'grid',
            gridTemplateColumns: '1fr 380px',
            gap:                 '16px',
            height:              'calc(100vh - 340px)',
            minHeight:           '400px',
          }}>
            {/* Activity feed */}
            <div style={{ animation: 'fadeUp 0.5s 0.3s ease both', overflow: 'hidden' }}>
              <ActivityFeed activity={activity} isPolling={isPolling} />
            </div>

            {/* Pipeline funnel */}
            <div style={{ animation: 'fadeUp 0.5s 0.38s ease both' }}>
              <PipelineFunnel pipeline={pipeline} />
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

// ─── Live clock ────────────────────────────────────────────────
function LiveClock() {
  const [time, setTime] = useStateWithUpdate();

  useEffect(() => {
    const t = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontSize: '14px', color: '#E2E8F0', fontFamily: 'JetBrains Mono, monospace', fontWeight: 500 }}>
        {time}
      </div>
      <div style={{ fontSize: '11px', color: '#334155' }}>
        {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
      </div>
    </div>
  );
}

function formatTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}

// tiny hook to avoid import confusion
import { useState } from 'react';
function useStateWithUpdate(initial = formatTime()) {
  return useState(initial);
}
