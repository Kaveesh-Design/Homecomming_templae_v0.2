import React from 'react';

export default function RoyalDivider({ dark = false, className = '' }) {
  return (
    <div className={`royal-divider ${className}`} aria-hidden="true">
      <span
        className="royal-divider-line"
        style={
          dark
            ? { background: 'linear-gradient(90deg, transparent, #d4af37, #f4dfa0)' }
            : undefined
        }
      />
      <span
        className="royal-divider-diamond"
        style={
          dark
            ? { background: '#d4af37', borderColor: '#fff2cc' }
            : undefined
        }
      />
      <span
        className="royal-divider-line right"
        style={
          dark
            ? { background: 'linear-gradient(90deg, #f4dfa0, #d4af37, transparent)' }
            : undefined
        }
      />
    </div>
  );
}
