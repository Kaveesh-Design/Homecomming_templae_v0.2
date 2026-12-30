import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ monogram = 'K & D', brand = 'K&D Moments' }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 50% 42%, #590c20 0%, #2b0510 56%, #140207 100%)',
        color: '#f8ecc9',
      }}
    >
      <motion.div
        animate={{ scale: [0.96, 1.03, 0.96], opacity: [0.82, 1, 0.82] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: 112,
          height: 112,
          borderRadius: '50%',
          border: '1px solid rgba(212, 175, 55, 0.65)',
          boxShadow: '0 0 42px rgba(212, 175, 55, 0.24), inset 0 0 22px rgba(212, 175, 55, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
        }}
      >
        <span
          className="font-serif gold-text-light"
          style={{ fontSize: '2rem', fontStyle: 'italic', letterSpacing: '0.06em' }}
        >
          {monogram}
        </span>
      </motion.div>

      <p
        className="font-sans"
        style={{
          fontSize: '0.72rem',
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: 'rgba(241, 220, 160, 0.85)',
          margin: '0 0 18px',
        }}
      >
        Preparing Your Royal Invitation
      </p>

      <div
        style={{
          width: 180,
          height: 2,
          borderRadius: 99,
          overflow: 'hidden',
          background: 'rgba(212, 175, 55, 0.18)',
        }}
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '55%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, #f1dca0, #d4af37, transparent)',
          }}
        />
      </div>

      <span
        className="font-sans"
        style={{
          position: 'absolute',
          bottom: 28,
          fontSize: '0.66rem',
          letterSpacing: '0.26em',
          textTransform: 'uppercase',
          color: 'rgba(241, 220, 160, 0.45)',
        }}
      >
        {brand}
      </span>
    </motion.div>
  );
}
