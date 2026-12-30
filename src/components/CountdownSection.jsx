import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import RoyalDivider from './RoyalDivider';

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
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="velvet-surface"
      style={{
        padding: 'clamp(4rem, 8vh, 6rem) 0',
        color: '#fcf6ee',
        overflow: 'hidden',
      }}
    >
      <div className="section-container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'rgba(241, 220, 160, 0.8)',
              margin: '0 0 0.7rem',
            }}
          >
            Save The Moment
          </p>

          <h2
            className="font-display gold-text-light"
            style={{
              fontSize: 'clamp(1.85rem, 4.2vw, 2.9rem)',
              fontWeight: 500,
              margin: '0 0 1.25rem',
            }}
          >
            Counting Down to Our Special Day
          </h2>

          <RoyalDivider dark />
        </motion.div>

        {timeLeft.expired ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              maxWidth: 620,
              margin: '2.75rem auto 0',
              padding: '2.4rem 2rem',
              borderRadius: 12,
              border: '1px solid rgba(212, 175, 55, 0.55)',
              background: 'rgba(255, 255, 255, 0.06)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <Sparkles size={26} color="#f1dca0" style={{ margin: '0 auto 0.9rem' }} />
            <h3
              className="font-script gold-text-light"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.3rem)', margin: '0 0 0.5rem' }}
            >
              The Celebration Has Begun
            </h3>
            <p
              className="font-serif"
              style={{
                fontSize: '1.18rem',
                fontStyle: 'italic',
                color: 'rgba(255, 246, 234, 0.9)',
                margin: 0,
              }}
            >
              {config.messages.celebrationStarted}
            </p>
          </motion.div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 'clamp(0.85rem, 2.2vw, 1.5rem)',
              maxWidth: 740,
              margin: '2.8rem auto 0',
            }}
          >
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  padding: 'clamp(1.35rem, 3vw, 2rem) 0.75rem',
                  borderRadius: 10,
                  background: 'rgba(255, 252, 247, 0.97)',
                  border: '1px solid rgba(212, 175, 55, 0.78)',
                  boxShadow:
                    '0 18px 40px -16px rgba(0, 0, 0, 0.45), inset 0 0 0 4px rgba(110, 15, 36, 0.08)',
                }}
              >
                <span
                  className="font-display"
                  style={{
                    display: 'block',
                    fontSize: 'clamp(2.2rem, 5.2vw, 3.4rem)',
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
                    marginTop: '0.55rem',
                    fontSize: '0.64rem',
                    fontWeight: 600,
                    letterSpacing: '0.26em',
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

        <p
          className="font-serif"
          style={{
            marginTop: '2.2rem',
            fontSize: '1.12rem',
            fontStyle: 'italic',
            color: 'rgba(255, 244, 224, 0.8)',
          }}
        >
          {config.event.dateDisplay} &bull; {config.event.venue}
        </p>
      </div>
    </section>
  );
}
