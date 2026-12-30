import React from 'react';
import { motion } from 'framer-motion';
import RoyalDivider from './RoyalDivider';
import floralCornerDark from '../assets/floral-corner.jpg';

export default function ThankYouFooter({ config }) {
  const { couple, branding, messages } = config;

  return (
    <footer
      className="velvet-surface"
      style={{
        position: 'relative',
        padding: 'clamp(4.8rem, 10vh, 7.5rem) 0 2.5rem',
        color: '#fcf6ee',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Top gold royal rule */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background:
            'linear-gradient(90deg, transparent 0%, #d4af37 30%, #f5e2a8 50%, #d4af37 70%, transparent 100%)',
          zIndex: 2,
        }}
      />

      {/* Soft ambient floral corners */}
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -12,
          left: -12,
          width: 'clamp(140px, 22vw, 280px)',
          opacity: 0.42,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -12,
          right: -12,
          width: 'clamp(140px, 22vw, 280px)',
          transform: 'scaleX(-1)',
          opacity: 0.42,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div className="section-container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.66rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'rgba(241, 220, 160, 0.8)',
              margin: '0 0 0.85rem',
            }}
          >
            With Heartfelt Gratitude
          </p>

          <h2
            className="font-display gold-text-light"
            style={{
              fontSize: 'clamp(1.9rem, 4.4vw, 3rem)',
              fontWeight: 500,
              margin: '0 0 1rem',
              lineHeight: 1.2,
            }}
          >
            Your Presence Is Our Greatest Gift
          </h2>

          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1.12rem, 2.2vw, 1.38rem)',
              fontStyle: 'italic',
              color: 'rgba(255, 246, 234, 0.88)',
              maxWidth: 560,
              margin: '0 auto 2rem',
              lineHeight: 1.65,
            }}
          >
            &ldquo;{messages.thankYouBody}&rdquo;
          </p>

          <RoyalDivider dark />

          <div style={{ margin: '2.3rem 0 2.8rem' }}>
            <p
              className="font-sans"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'rgba(241, 220, 160, 0.78)',
                margin: '0 0 0.4rem',
              }}
            >
              With Love,
            </p>
            <p
              className="font-script gold-text-light"
              style={{
                fontSize: 'clamp(2.9rem, 7vw, 4.6rem)',
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              {couple.bride.firstName} &amp; {couple.groom.firstName}
            </p>
          </div>
        </motion.div>

        <div
          style={{
            borderTop: '1px solid rgba(212, 175, 55, 0.24)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          <span
            className="font-display gold-text-light"
            style={{
              fontSize: '0.88rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          >
            {branding.name}
          </span>
          <span
            className="font-sans"
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(241, 220, 160, 0.5)',
            }}
          >
            {branding.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
