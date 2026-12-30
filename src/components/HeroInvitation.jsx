import React from 'react';
import { motion } from 'framer-motion';
import RoyalDivider from './RoyalDivider';
import floralCornerLight from '../assets/floral-corner-light.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroInvitation({ config }) {
  const { couple, messages } = config;

  return (
    <section
      id="invitation"
      style={{
        position: 'relative',
        padding: 'clamp(4rem, 9vh, 6.8rem) 0 clamp(3.5rem, 7vh, 5.5rem)',
        background:
          'radial-gradient(circle at 50% 0%, #fffdf9 0%, #faf3ea 56%, #f3e4d7 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Top royal velvet & gold ribbon accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background:
            'linear-gradient(90deg, #3b0816 0%, #7c132b 24%, #d4af37 50%, #7c132b 76%, #3b0816 100%)',
        }}
      />

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="silk-paper gold-double-frame"
          style={{
            maxWidth: 880,
            margin: '0 auto',
            padding: 'clamp(3.2rem, 7vw, 5.4rem) clamp(1.5rem, 5vw, 4.2rem)',
            textAlign: 'center',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            borderRadius: 8,
            position: 'relative',
          }}
        >
          {/* Giant subtle monogram watermark behind the calligraphy */}
          <span
            aria-hidden="true"
            className="font-script"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: 'clamp(11rem, 26vw, 20rem)',
              color: 'rgba(110, 15, 36, 0.032)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1,
            }}
          >
            {couple.monogram}
          </span>

          {/* Ornamental corner borders */}
          <span className="corner-ornament tl" />
          <span className="corner-ornament tr" />
          <span className="corner-ornament bl" />
          <span className="corner-ornament br" />

          {/* Botanical Corner Florals */}
          <img
            src={floralCornerLight}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 'clamp(130px, 22vw, 250px)',
              opacity: 0.82,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <img
            src={floralCornerLight}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 'clamp(130px, 22vw, 250px)',
              transform: 'scaleX(-1)',
              opacity: 0.8,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <img
            src={floralCornerLight}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: 'clamp(115px, 19vw, 205px)',
              transform: 'scaleY(-1)',
              opacity: 0.54,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <img
            src={floralCornerLight}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 'clamp(115px, 19vw, 205px)',
              transform: 'scale(-1, -1)',
              opacity: 0.54,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          <div style={{ position: 'relative', zIndex: 3 }}>
            {/* Top Small Gold Wax Crest */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              style={{
                width: 62,
                height: 62,
                margin: '0 auto 1.35rem',
                borderRadius: '50%',
                border: '1px solid #d4af37',
                background: 'linear-gradient(145deg, #7f142c, #490817)',
                boxShadow: '0 8px 22px -6px rgba(78, 10, 26, 0.45), inset 0 0 0 3px rgba(241, 220, 160, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                className="font-serif gold-text-light"
                style={{ fontSize: '1.08rem', fontStyle: 'italic', fontWeight: 600 }}
              >
                {couple.monogram}
              </span>
            </motion.div>

            {/* Open Luxury Blessing Line */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="font-sans"
              style={{
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#9c7834',
                margin: '0 0 1.9rem',
              }}
            >
              With The Blessings Of Their Families
            </motion.p>

            {/* Flowing Open-Silk Couple Calligraphy (No heavy boxes) */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.26}
            >
              <p
                className="font-serif"
                style={{
                  fontSize: '0.98rem',
                  fontStyle: 'italic',
                  color: '#73535c',
                  margin: '0 0 0.25rem',
                }}
              >
                {couple.bride.parents} joyfully invite you to celebrate their daughter
              </p>
              <h2
                className="font-script"
                style={{
                  fontSize: 'clamp(3.3rem, 8.6vw, 5.4rem)',
                  lineHeight: 1.06,
                  margin: '0.1rem 0 0',
                  color: '#6e0f24',
                  textShadow: '0 6px 24px rgba(110, 15, 36, 0.1)',
                }}
              >
                {couple.bride.fullName}
              </h2>
            </motion.div>

            {/* Delicate Gold Hairline & Ampersand */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.36}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.1rem',
                margin: '0.9rem auto',
                maxWidth: 340,
              }}
            >
              <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
              <span
                className="font-serif gold-text"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.2rem)',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  lineHeight: 1,
                }}
              >
                &amp;
              </span>
              <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #d4af37, transparent)' }} />
            </motion.div>

            {/* Groom */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.44}
            >
              <h2
                className="font-script"
                style={{
                  fontSize: 'clamp(3.3rem, 8.6vw, 5.4rem)',
                  lineHeight: 1.06,
                  margin: '0 0 0.2rem',
                  color: '#6e0f24',
                  textShadow: '0 6px 24px rgba(110, 15, 36, 0.1)',
                }}
              >
                {couple.groom.fullName}
              </h2>
              <p
                className="font-serif"
                style={{
                  fontSize: '0.98rem',
                  fontStyle: 'italic',
                  color: '#73535c',
                  margin: 0,
                }}
              >
                beloved son of {couple.groom.parents}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.54}
              style={{ margin: '2.2rem 0 1.8rem' }}
            >
              <RoyalDivider />
            </motion.div>

            {/* Editorial Homecoming Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.62}
              className="font-display"
              style={{
                fontSize: 'clamp(1.08rem, 2.4vw, 1.45rem)',
                fontWeight: 500,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#4e0c1e',
                margin: '0 auto 1.25rem',
                maxWidth: 640,
                lineHeight: 1.55,
              }}
            >
              At Their Royal Homecoming Celebration
            </motion.h1>

            {/* Romantic Quote */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.7}
              className="font-serif"
              style={{
                fontSize: 'clamp(1.12rem, 2.1vw, 1.32rem)',
                fontStyle: 'italic',
                lineHeight: 1.75,
                color: '#5a3a44',
                maxWidth: 590,
                margin: '0 auto',
              }}
            >
              &ldquo;{messages.invitationBody}&rdquo;
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
