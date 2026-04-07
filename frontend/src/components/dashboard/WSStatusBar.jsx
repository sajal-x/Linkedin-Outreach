'use client';

/**
 * WSStatusBar — shows WebSocket connection status at top of dashboard
 * Props: status ('connecting'|'connected'|'disconnected'|'error'), isPolling, onRefresh
 */
export function WSStatusBar({ status, isPolling, onRefresh, lastEvent }) {
  const configs = {
    connecting:   { color: '#FFD93D', dot: '#FFD93D', label: 'Connecting...',   pulse: true  },
    connected:    { color: '#00FFC2', dot: '#00FFC2', label: 'Live',            pulse: true  },
    disconnected: { color: '#FF4D6D', dot: '#FF4D6D', label: 'Disconnected',    pulse: false },
    error:        { color: '#FF4D6D', dot: '#FF4D6D', label: 'Connection error', pulse: false },
  };

  const cfg = configs[status] || configs.disconnected;

  return (
    <div style={{
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'space-between',
      padding:        '8px 16px',
      background:     '#080B14',
      borderBottom:   '1px solid #1E2D40',
      fontSize:       '12px',
      fontFamily:     'JetBrains Mono, monospace',
    }}>
      {/* Left: status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width:      '7px',
          height:     '7px',
          borderRadius: '50%',
          background: cfg.dot,
          animation:  cfg.pulse ? 'dotPulse 2s infinite' : 'none',
        }} />
        <span style={{ color: cfg.color }}>{cfg.label}</span>

        {isPolling && (
          <>
            <span style={{ color: '#334155' }}>·</span>
            <span style={{ color: '#FFD93D', animation: 'breathe 1.5s infinite' }}>
              🔄 polling LinkedIn...
            </span>
          </>
        )}
      </div>

      {/* Right: last event + refresh */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {lastEvent && (
          <span style={{ color: '#334155' }}>
            last event: <span style={{ color: '#64748B' }}>{lastEvent.event}</span>
          </span>
        )}
        <button
          onClick={onRefresh}
          disabled={status !== 'connected'}
          style={{
            background:  'transparent',
            border:      '1px solid #1E2D40',
            color:       status === 'connected' ? '#64748B' : '#334155',
            borderRadius:'6px',
            padding:     '3px 10px',
            cursor:      status === 'connected' ? 'pointer' : 'not-allowed',
            fontSize:    '11px',
            fontFamily:  'JetBrains Mono, monospace',
            transition:  'all 0.2s',
          }}
          onMouseEnter={e => { if (status === 'connected') e.target.style.borderColor = '#00D4FF'; }}
          onMouseLeave={e => { e.target.style.borderColor = '#1E2D40'; }}
        >
          ↻ refresh
        </button>
      </div>
    </div>
  );
}
