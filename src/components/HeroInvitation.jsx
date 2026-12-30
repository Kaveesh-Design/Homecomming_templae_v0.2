import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Navigation } from 'lucide-react';
import RoyalDivider from './RoyalDivider';
import floralCornerLight from '../assets/floral-corner-light.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroInvitation({ config }) {
  const { couple, event, messages } = config;

  const quickInfo = [
    { icon: Calendar, label: 'Date', value: event.dateDisplay },
    { icon: Clock, label: 'Time', value: event.timeDisplay },
    { icon: MapPin, label: 'Venue', value: event.venue },
    { icon: Shirt, label: 'Dress Code', value: event.dressCode },
  ];

  return (
    <section
      id="invitation"
      style={{
        position: 'relative',
        padding: 'clamp(4.5rem, 9vh, 7rem) 0 clamp(3rem, 6vh, 5rem)',
        background:
          'linear-gradient(180deg, #fffdf9 0%, #fcf7f0 52%, #f7ece1 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle top red velvet royal ribbon band */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background:
            'linear-gradient(90deg, #3b0816 0%, #7c132b 25%, #d4af37 50%, #7c132b 75%, #3b0816 100%)',
        }}
      />

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="silk-paper gold-double-frame"
          style={{
            maxWidth: 920,
            margin: '0 auto',
            padding: 'clamp(3rem, 7vw, 5.5rem) clamp(1.5rem, 5vw, 4.2rem)',
            textAlign: 'center',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
          }}
        >
          {/* Ornamental corner borders */}
          <span className="corner-ornament tl" />
          <span className="corner-ornament tr" />
          <span className="corner-ornament bl" />
          <span className="corner-ornament br" />

          {/* Botanical Corner Florals blended seamlessly onto white silk */}
          <img
            src={floralCornerLight}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 'clamp(130px, 22vw, 240px)',
              opacity: 0.82,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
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
              width: 'clamp(130px, 22vw, 240px)',
              transform: 'scaleX(-1)',
              opacity: 0.78,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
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
              width: 'clamp(115px, 18vw, 200px)',
              transform: 'scaleY(-1)',
              opacity: 0.55,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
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
              width: 'clamp(115px, 18vw, 200px)',
              transform: 'scale(-1, -1)',
              opacity: 0.55,
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
            }}
          />

          {/* Card Content */}
          <div style={{ position: 'relative', zIndex: 3 }}>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.12}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.45rem 1.25rem',
                borderRadius: 999,
                border: '1px solid rgba(110, 15, 36, 0.25)',
                background: 'rgba(110, 15, 36, 0.04)',
                marginBottom: '1.65rem',
              }}
            >
              <span
                className="font-sans"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: '#6e0f24',
                }}
              >
                Together with Their Families
              </span>
            </motion.div>

            {/* Bride Name & Parents */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.24}>
              <h2
                className="font-script"
                style={{
                  fontSize: 'clamp(3.1rem, 8.2vw, 5.2rem)',
                  lineHeight: 1.05,
                  margin: 0,
                  color: '#6e0f24',
                  textShadow: '0 4px 20px rgba(110, 15, 36, 0.08)',
                }}
              >
                {couple.bride.fullName}
              </h2>
              <p
                className="font-serif"
                style={{
                  fontSize: 'clamp(1rem, 1.9vw, 1.18rem)',
                  fontStyle: 'italic',
                  color: '#5f434c',
                  margin: '0.35rem 0 0',
                }}
              >
                Daughter of {couple.bride.parents}
              </p>
            </motion.div>

            {/* Ampersand */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.34}
              style={{ margin: '1rem 0' }}
            >
              <span
                className="font-serif gold-text"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  lineHeight: 1,
                }}
              >
                &amp;
              </span>
            </motion.div>

            {/* Groom Name & Parents */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.44}>
              <h2
                className="font-script"
                style={{
                  fontSize: 'clamp(3.1rem, 8.2vw, 5.2rem)',
                  lineHeight: 1.05,
                  margin: 0,
                  color: '#6e0f24',
                  textShadow: '0 4px 20px rgba(110, 15, 36, 0.08)',
                }}
              >
                {couple.groom.fullName}
              </h2>
              <p
                className="font-serif"
                style={{
                  fontSize: 'clamp(1rem, 1.9vw, 1.18rem)',
                  fontStyle: 'italic',
                  color: '#5f434c',
                  margin: '0.35rem 0 0',
                }}
              >
                Son of {couple.groom.parents}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.54}
              style={{ margin: '2rem 0' }}
            >
              <RoyalDivider />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.62}
              className="font-display"
              style={{
                fontSize: 'clamp(1.05rem, 2.2vw, 1.38rem)',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#3b1021',
                maxWidth: 660,
                margin: '0 auto 1.35rem',
                lineHeight: 1.55,
              }}
            >
              Cordially Invite You to Celebrate Their Homecoming
            </motion.h1>

            {/* Romantic Message */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.72}
              className="font-serif"
              style={{
                fontSize: 'clamp(1.12rem, 2.1vw, 1.32rem)',
                fontStyle: 'italic',
                lineHeight: 1.75,
                color: '#52343e',
                maxWidth: 640,
                margin: '0 auto 2.5rem',
              }}
            >
              &ldquo;{messages.invitationBody}&rdquo;
            </motion.p>

            {/* Key Info Grid */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.82}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                gap: '1rem',
                padding: '1.5rem 1.25rem',
                borderTop: '1px solid rgba(176, 141, 87, 0.35)',
                borderBottom: '1px solid rgba(176, 141, 87, 0.35)',
                background: 'rgba(255, 255, 255, 0.72)',
                borderRadius: 6,
                marginBottom: '1.25rem',
              }}
            >
              {quickInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        border: '1px solid rgba(212, 175, 55, 0.6)',
                        background: 'rgba(110, 15, 36, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#6e0f24',
                      }}
                    >
                      <Icon size={16} strokeWidth={1.7} />
                    </div>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '0.62rem',
                        fontWeight: 600,
                        letterSpacing: '0.24em',
                        textTransform: 'uppercase',
                        color: '#9c7834',
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="font-serif"
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        color: '#3b1021',
                        lineHeight: 1.35,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* Full Venue Address */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.88}
              className="font-sans"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.06em',
                color: '#664952',
                margin: '0 auto 1.85rem',
                maxWidth: 540,
                lineHeight: 1.6,
              }}
            >
              {event.address}
            </motion.p>

            {/* Google Maps Directions Button */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.94}>
              <a
                href={event.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury"
              >
                <Navigation size={14} />
                <span>View Google Maps Directions</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
