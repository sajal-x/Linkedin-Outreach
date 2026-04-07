'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * StatCard — animated metric widget
 * Props: label, value, subLabel, icon, color, progress (0-100), trend
 */
export function StatCard({ label, value, subLabel, icon, color = '#00D4FF', progress, trend }) {
  const [displayed, setDisplayed] = useState(0);
  const prevValue = useRef(0);

  // Count-up animation whenever value changes
  useEffect(() => {
    const start = prevValue.current;
    const end   = typeof value === 'number' ? value : 0;
    if (start === end) return;

    const duration = 1000;
    const steps    = 40;
    const inc      = (end - start) / steps;
    let   current  = start;
    let   step     = 0;

    const timer = setInterval(() => {
      step++;
      current += inc;
      setDisplayed(Math.round(step < steps ? current : end));
      if (step >= steps) {
        clearInterval(timer);
        prevValue.current = end;
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const displayValue = typeof value === 'string' ? value : displayed;

  return (
    <div style={{
      background:   '#0D1117',
      border:       `1px solid #1E2D40`,
      borderRadius: '12px',
      padding:      '20px 24px',
      position:     'relative',
      overflow:     'hidden',
      transition:   'border-color 0.3s, box-shadow 0.3s',
      cursor:       'default',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor  = color + '55';
      e.currentTarget.style.boxShadow    = `0 0 24px ${color}18`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor  = '#1E2D40';
      e.currentTarget.style.boxShadow    = 'none';
    }}
    >
      {/* Top accent line */}
      <div style={{
        position:   'absolute', top: 0, left: 0, right: 0,
        height:     '2px',
        background: `linear-gradient(90deg, ${color}, transparent)`,
      }} />

      {/* Icon + label */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <span style={{ fontSize: '11px', color: '#64748B', letterSpacing: '0.08em', fontFamily: 'JetBrains Mono, monospace' }}>
          {label.toUpperCase()}
        </span>
        <span style={{ fontSize: '20px' }}>{icon}</span>
      </div>

      {/* Value */}
      <div style={{
        fontSize:   '32px',
        fontWeight: '700',
        color:      '#E2E8F0',
        fontFamily: 'Syne, sans-serif',
        lineHeight: 1,
        marginBottom: '8px',
      }}>
        {displayValue}
        {trend && (
          <span style={{ fontSize: '13px', color: trend > 0 ? '#00FFC2' : '#FF4D6D', marginLeft: '8px', fontFamily: 'JetBrains Mono' }}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>

      {/* Sub label */}
      {subLabel && (
        <div style={{ fontSize: '12px', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
          {subLabel}
        </div>
      )}

      {/* Progress bar (for connections today) */}
      {progress !== undefined && (
        <div style={{ marginTop: '12px' }}>
          <div style={{ height: '4px', background: '#1E2D40', borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{
              height:     '100%',
              width:      `${Math.min(progress, 100)}%`,
              background: `linear-gradient(90deg, ${color}, ${color}88)`,
              borderRadius: '99px',
              transition: 'width 1s ease',
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
