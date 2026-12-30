import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

function computeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection({ config }) {
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(config.event.isoDateTime));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeRemaining(config.event.isoDateTime));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.event.isoDateTime]);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="velvet-surface"
      style={{
        padding: 'clamp(2rem, 4vh, 2.75rem) 0',
        color: '#fcf6ee',
        overflow: 'hidden',
      }}
    >
      <div
        className="section-container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(1.25rem, 3vw, 2.75rem)',
          textAlign: 'center',
        }}
      >
        {/* Compact Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span
            className="font-sans"
            style={{
              display: 'block',
              fontSize: '0.58rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(241, 220, 160, 0.8)',
              marginBottom: '0.25rem',
            }}
          >
            Counting Down
          </span>
          <h2
            className="font-script gold-text-light"
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.3rem)',
              lineHeight: 1.08,
              margin: 0,
            }}
          >
            To Our Special Day
          </h2>
        </motion.div>

        {timeLeft.expired ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.7rem 1.4rem',
              borderRadius: 999,
              border: '1px solid rgba(212, 175, 55, 0.55)',
              background: 'rgba(255, 255, 255, 0.08)',
            }}
          >
            <Sparkles size={16} color="#f1dca0" />
            <span className="font-serif" style={{ fontSize: '1.08rem', fontStyle: 'italic' }}>
              The Celebration Has Begun
            </span>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(0.5rem, 1.4vw, 0.85rem)',
            }}
          >
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                style={{
                  minWidth: 'clamp(62px, 15vw, 78px)',
                  padding: '0.7rem 0.5rem',
                  borderRadius: 8,
                  background: 'rgba(255, 252, 247, 0.96)',
                  border: '1px solid rgba(212, 175, 55, 0.78)',
                  boxShadow: '0 10px 24px -12px rgba(0, 0, 0, 0.45)',
                }}
              >
                <span
                  className="font-display"
                  style={{
                    display: 'block',
                    fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)',
                    fontWeight: 600,
                    lineHeight: 1.05,
                    color: '#6e0f24',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {unit.value}
                </span>
                <span
                  className="font-sans"
                  style={{
                    display: 'block',
                    marginTop: '0.28rem',
                    fontSize: '0.52rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#9c7834',
                  }}
                >
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
