'use client';

import { useEffect, useRef } from 'react';

const EVENT_CONFIG = {
  accept:          { color: '#00FFC2', icon: '🔗', label: 'New accept' },
  connection_sent: { color: '#FFD93D', icon: '➕', label: 'Request sent' },
  first_dm:        { color: '#00D4FF', icon: '📨', label: 'DM sent' },
  followup:        { color: '#7B61FF', icon: '🔁', label: 'Follow-up sent' },
  reply:           { color: '#00FFC2', icon: '💬', label: 'Reply received' },
  error:           { color: '#FF4D6D', icon: '❌', label: 'Error' },
};

function timeAgo(isoString) {
  if (!isoString) return '';
  const diff = Math.floor((Date.now() - new Date(isoString)) / 1000);
  if (diff < 60)    return `${diff}s ago`;
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function ActivityItem({ item, isNew }) {
  const cfg = EVENT_CONFIG[item.type] || EVENT_CONFIG.error;

  return (
    <div style={{
      display:       'flex',
      alignItems:    'flex-start',
      gap:           '12px',
      padding:       '10px 16px',
      borderLeft:    `3px solid ${cfg.color}`,
      background:    isNew ? `${cfg.color}08` : 'transparent',
      borderBottom:  '1px solid #0D1117',
      animation:     isNew ? 'slideInRight 0.3s ease' : 'none',
      transition:    'background 0.5s',
    }}>
      <span style={{ fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>{cfg.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#E2E8F0', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {cfg.label}: <span style={{ color: cfg.color }}>{item.lead}</span>
          </span>
          <span style={{ fontSize: '11px', color: '#334155', flexShrink: 0, fontFamily: 'JetBrains Mono, monospace' }}>
            {timeAgo(item.time)}
          </span>
        </div>
        {item.meta && (
          <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item.meta}
          </div>
        )}
      </div>
    </div>
  );
}

export function ActivityFeed({ activity = [], isPolling = false }) {
  const listRef   = useRef(null);
  const prevLen   = useRef(0);
  const newCount  = activity.length - prevLen.current;

  useEffect(() => {
    prevLen.current = activity.length;
  }, [activity.length]);

  return (
    <div style={{
      background:   '#0D1117',
      border:       '1px solid #1E2D40',
      borderRadius: '12px',
      overflow:     'hidden',
      display:      'flex',
      flexDirection:'column',
      height:       '100%',
    }}>
      {/* Header */}
      <div style={{
        display:      'flex',
        alignItems:   'center',
        justifyContent: 'space-between',
        padding:      '16px 20px',
        borderBottom: '1px solid #1E2D40',
        flexShrink:   0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: isPolling ? '#FFD93D' : '#00FFC2',
            animation:  'dotPulse 2s infinite',
          }} />
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#E2E8F0', fontFamily: 'Syne, sans-serif' }}>
            Live Activity
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {isPolling && (
            <span style={{ fontSize: '11px', color: '#FFD93D', fontFamily: 'JetBrains Mono, monospace', animation: 'breathe 1.5s infinite' }}>
              polling...
            </span>
          )}
          <span style={{ fontSize: '11px', color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>
            {activity.length} events
          </span>
        </div>
      </div>

      {/* Feed */}
      <div ref={listRef} style={{ overflowY: 'auto', flex: 1 }}>
        {activity.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', color: '#334155' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📡</div>
            <div style={{ fontSize: '13px', fontFamily: 'JetBrains Mono, monospace' }}>Waiting for activity...</div>
          </div>
        ) : (
          activity.map((item, idx) => (
            <ActivityItem key={item.id} item={item} isNew={idx < newCount} />
          ))
        )}
      </div>
    </div>
  );
}
