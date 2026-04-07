'use client';

import { useEffect, useState } from 'react';

const STAGES = [
  { key: 'total',     label: 'Total Leads',     color: '#7B61FF', icon: '👥' },
  { key: 'connected', label: 'Connected',        color: '#00D4FF', icon: '🔗' },
  { key: 'dm_sent',   label: 'DM Sent',          color: '#FFD93D', icon: '📨' },
  { key: 'replied',   label: 'Replied',           color: '#00FFC2', icon: '💬' },
  { key: 'converted', label: 'Converted',         color: '#FF4D6D', icon: '🎯' },
];

const WIDTHS = ['100%', '84%', '68%', '52%', '36%'];

export function PipelineFunnel({ pipeline = {} }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const topValue = pipeline.total || 1;

  return (
    <div style={{
      background:   '#0D1117',
      border:       '1px solid #1E2D40',
      borderRadius: '12px',
      padding:      '20px 24px',
    }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600, color: '#E2E8F0', fontFamily: 'Syne, sans-serif', marginBottom: '4px' }}>
          Lead Pipeline
        </div>
        <div style={{ fontSize: '12px', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
          Conversion funnel
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {STAGES.map((stage, i) => {
          const value  = pipeline[stage.key] || 0;
          const pct    = topValue > 0 ? Math.round((value / topValue) * 100) : 0;
          const delay  = `${i * 0.08}s`;

          return (
            <div key={stage.key} style={{
              display:   'flex',
              alignItems: 'center',
              gap:        '12px',
              opacity:    mounted ? 1 : 0,
              transform:  mounted ? 'translateY(0)' : 'translateY(-8px)',
              transition: `opacity 0.4s ${delay}, transform 0.4s ${delay}`,
            }}>
              {/* Label column */}
              <div style={{ width: '120px', flexShrink: 0 }}>
                <div style={{ fontSize: '12px', color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{stage.icon}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>{stage.label}</span>
                </div>
              </div>

              {/* Bar */}
              <div style={{ flex: 1, height: '28px', background: '#0A0F1A', borderRadius: '6px', overflow: 'hidden', position: 'relative' }}>
                <div style={{
                  height:     '100%',
                  width:      mounted ? `${Math.max(pct, 3)}%` : '0%',
                  background: `linear-gradient(90deg, ${stage.color}CC, ${stage.color}44)`,
                  borderRadius: '6px',
                  transition: `width 1s ${delay} ease`,
                  display:    'flex',
                  alignItems: 'center',
                  paddingLeft: '10px',
                }}>
                  {pct > 15 && (
                    <span style={{ fontSize: '11px', color: '#fff', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>
                      {pct}%
                    </span>
                  )}
                </div>
              </div>

              {/* Value */}
              <div style={{ width: '36px', textAlign: 'right', flexShrink: 0 }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: stage.color, fontFamily: 'JetBrains Mono, monospace' }}>
                  {value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Conversion rate summary */}
      {pipeline.total > 0 && pipeline.converted > 0 && (
        <div style={{
          marginTop:  '16px',
          paddingTop: '16px',
          borderTop:  '1px solid #1E2D40',
          display:    'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: '12px', color: '#64748B', fontFamily: 'JetBrains Mono, monospace' }}>
            Overall conversion
          </span>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#FF4D6D', fontFamily: 'JetBrains Mono, monospace' }}>
            {Math.round((pipeline.converted / pipeline.total) * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
