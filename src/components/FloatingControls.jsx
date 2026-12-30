import React from 'react';
import { Volume2, VolumeX, Gift } from 'lucide-react';

export default function FloatingControls({
  isMuted,
  onToggleMute,
  showReplay,
  onReplay,
  darkTheme,
}) {
  const pillBg = darkTheme
    ? 'rgba(56, 8, 22, 0.72)'
    : 'rgba(255, 255, 255, 0.88)';
  const pillColor = darkTheme ? '#f5e1a4' : '#6e0f24';
  const pillBorder = darkTheme
    ? 'rgba(212, 175, 55, 0.58)'
    : 'rgba(176, 141, 87, 0.6)';

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    height: 40,
    padding: '0 0.95rem',
    borderRadius: 999,
    border: `1px solid ${pillBorder}`,
    background: pillBg,
    color: pillColor,
    backdropFilter: 'blur(10px)',
    boxShadow: '0 10px 26px -10px rgba(36, 6, 16, 0.35)',
    cursor: 'pointer',
    fontSize: '0.64rem',
    fontWeight: 600,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    transition: 'transform 0.25s ease, background 0.25s ease',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'clamp(14px, 3vw, 24px)',
        right: 'clamp(14px, 3vw, 24px)',
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        gap: '0.55rem',
      }}
    >
      {showReplay && (
        <button
          type="button"
          onClick={onReplay}
          aria-label="Replay invitation box opening"
          style={baseStyle}
        >
          <Gift size={14} />
          <span>Box</span>
        </button>
      )}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        style={baseStyle}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        <span>{isMuted ? 'Sound Off' : 'Music On'}</span>
      </button>
    </div>
  );
}
