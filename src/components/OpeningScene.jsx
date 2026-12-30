import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import InvitationBox3D from './InvitationBox3D';
import { isWebGLAvailable } from '../utils/webgl';
import AmbientPetals from './AmbientPetals';
import floralCornerDark from '../assets/floral-corner.jpg';
import venueDecorBackdrop from '../assets/gallery/venue-decor.jpg';
import { soundEngine } from '../utils/soundEngine';

/**
 * Fallback 3D-styled CSS Red Velvet box shown gracefully if WebGL is unavailable.
 */
function FallbackVelvetBox({ config, isOpening, onOpen }) {
  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(); }}
      style={{
        position: 'relative',
        width: 'min(265px, 68vw)',
        height: 'min(196px, 50vw)',
        margin: '0 auto',
        perspective: 1100,
        cursor: isOpening ? 'default' : 'pointer',
        zIndex: 4,
      }}
    >
      <motion.div
        animate={isOpening ? { scale: 1.08, y: 20 } : { y: [0, -8, 0] }}
        transition={isOpening ? { duration: 1.2 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 12,
          background: 'linear-gradient(145deg, #7c132b, #4a0918)',
          border: '2px solid rgba(212, 175, 55, 0.72)',
          boxShadow: '0 30px 70px rgba(0,0,0,0.65), inset 0 0 35px rgba(212, 175, 55, 0.16)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'visible',
        }}
      >
        {/* Crossed champagne gold satin ribbon */}
        <motion.div
          animate={isOpening ? { opacity: 0, y: -60, scale: 1.15 } : { opacity: 1 }}
          transition={{ duration: 0.9 }}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: 26,
            transform: 'translateY(-50%)',
            background: 'linear-gradient(180deg, #f3dfa0, #c89f38, #f3dfa0)',
          }} />
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 26,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(90deg, #f3dfa0, #c89f38, #f3dfa0)',
          }} />
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #a8203c, #5c0c1f 75%)',
            border: '2px solid #f0d890',
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span className="font-serif gold-text-light" style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
              {config.couple.monogram}
            </span>
          </div>
        </motion.div>

        {/* Rising white card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={isOpening ? { opacity: 1, y: -95, scale: 1.05 } : { opacity: 0 }}
          transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="silk-paper"
          style={{
            position: 'absolute',
            width: '82%',
            padding: '1.5rem 1rem',
            borderRadius: 6,
            border: '2px solid #d4af37',
            textAlign: 'center',
            boxShadow: '0 24px 54px rgba(0,0,0,0.45)',
          }}
        >
          <p className="font-script" style={{ fontSize: '2.1rem', color: '#6e0f24', margin: 0 }}>
            {config.couple.bride.firstName} &amp; {config.couple.groom.firstName}
          </p>
          <p className="font-sans" style={{ fontSize: '0.62rem', letterSpacing: '0.24em', color: '#8f6c28', marginTop: 6 }}>
            {config.event.dateDisplay}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function OpeningScene({ config, onEnterInvitation, onReady }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showLightWash, setShowLightWash] = useState(false);
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    soundEngine.playOpenBox();
    // Start subtle romantic ambient track after user gesture
    if (!soundEngine.isMuted) {
      soundEngine.startAmbient();
    }

    if (!webglOk) {
      window.setTimeout(() => setShowLightWash(true), 1200);
      window.setTimeout(() => onEnterInvitation(), 2100);
    }
  };

  const handleLightWash = () => {
    setShowLightWash(true);
    window.setTimeout(() => {
      onEnterInvitation();
    }, 850);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 50% 44%, #6a0f25 0%, #3a0714 48%, #160208 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'clamp(1.75rem, 4vh, 3.2rem) 1.25rem',
      }}
    >
      {/* Atmospheric Homecoming Function Background Image blended seamlessly with the 3D box */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1.06, opacity: 0.72 }}
        animate={isOpening ? { scale: 1.14, opacity: 0.55 } : { scale: 1.02, opacity: 0.78 }}
        transition={{ duration: isOpening ? 2.4 : 10, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: -16,
          backgroundImage: `url(${venueDecorBackdrop})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(1.4px) saturate(1.1) brightness(0.54)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Deep Red Velvet Vignette & Golden Spotlight blending the image with the surprise box */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.24) 0%, rgba(74, 9, 25, 0.52) 42%, rgba(22, 2, 8, 0.86) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Corner botanical floral accents blended seamlessly */}
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -18,
          left: -18,
          width: 'clamp(150px, 24vw, 310px)',
          opacity: 0.62,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          filter: 'blur(0.4px)',
          zIndex: 2,
        }}
      />
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -18,
          right: -18,
          width: 'clamp(150px, 24vw, 310px)',
          transform: 'scaleX(-1)',
          opacity: 0.56,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          filter: 'blur(0.4px)',
          zIndex: 2,
        }}
      />
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -24,
          left: -24,
          width: 'clamp(130px, 20vw, 250px)',
          transform: 'scaleY(-1)',
          opacity: 0.45,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          filter: 'blur(1.2px)',
          zIndex: 2,
        }}
      />
      <img
        src={floralCornerDark}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -24,
          right: -24,
          width: 'clamp(130px, 20vw, 250px)',
          transform: 'scale(-1, -1)',
          opacity: 0.45,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          filter: 'blur(1.2px)',
          zIndex: 2,
        }}
      />

      {/* Ambient rose petals & gold dust */}
      <AmbientPetals theme="dark" density="rich" />

      {/* Centerpiece 3D Invitation Box */}
      {webglOk ? (
        <InvitationBox3D
          config={config}
          isOpening={isOpening}
          onOpenStart={handleOpen}
          onLightWash={handleLightWash}
          onReady={onReady}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 'clamp(0px, 8vh, 52px)',
            zIndex: 3,
          }}
        >
          <FallbackVelvetBox config={config} isOpening={isOpening} onOpen={handleOpen} />
        </div>
      )}

      {/* Top Royal Heading */}
      <motion.div
        animate={isOpening ? { opacity: 0, y: -22 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 5,
          textAlign: 'center',
          pointerEvents: 'none',
          maxWidth: 680,
        }}
      >
        <p
          className="font-sans"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.34em',
            textTransform: 'uppercase',
            color: 'rgba(245, 224, 166, 0.78)',
            margin: '0 0 0.75rem',
          }}
        >
          {config.branding.name} Presents
        </p>

        <h1
          className="font-display gold-text-light"
          style={{
            fontSize: 'clamp(2rem, 5.2vw, 3.6rem)',
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '0.02em',
            margin: 0,
            textShadow: '0 8px 34px rgba(0,0,0,0.48)',
          }}
        >
          A Royal Celebration of Love
        </h1>

        <p
          className="font-serif"
          style={{
            fontSize: 'clamp(1.1rem, 2.3vw, 1.48rem)',
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            color: 'rgba(255, 246, 234, 0.9)',
            margin: '0.65rem 0 0',
          }}
        >
          An Invitation to Our Homecoming
        </p>
      </motion.div>

      {/* Bottom Interactive CTA */}
      <motion.div
        animate={isOpening ? { opacity: 0, y: 26 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 6,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.85rem',
        }}
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="btn-luxury animate-pulse-gold"
          style={{
            background:
              'linear-gradient(135deg, rgba(110,15,36,0.92), rgba(70,8,22,0.96), rgba(110,15,36,0.92))',
            padding: '1rem 2.4rem',
          }}
        >
          <Sparkles size={15} />
          <span>Open the Invitation</span>
        </button>

        <p
          className="font-sans"
          style={{
            fontSize: '0.64rem',
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'rgba(241, 220, 160, 0.62)',
            margin: 0,
          }}
        >
          Tap the velvet box or button to unveil
        </p>
      </motion.div>

      {/* Golden-White Light Wash Transition Overlay */}
      <AnimatePresence>
        {showLightWash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 30,
              background:
                'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff7e6 42%, #f4dfb0 100%)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
