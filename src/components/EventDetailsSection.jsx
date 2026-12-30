import React from 'react';
import { motion } from 'framer-motion';
import {
  CalendarHeart,
  Clock3,
  Crown,
  MapPin,
  Shirt,
  Sparkles,
  Info,
  Wine,
  CakeSlice,
  UtensilsCrossed,
} from 'lucide-react';
import RoyalDivider from './RoyalDivider';

const SCHEDULE_META = [
  { icon: Wine, shortNote: 'Welcome drinks' },
  { icon: Crown, shortNote: 'Oil lamp welcome' },
  { icon: CakeSlice, shortNote: 'Toast & first dance' },
  { icon: UtensilsCrossed, shortNote: 'Royal dinner' },
];

export default function EventDetailsSection({ config }) {
  const { event, schedule, couple } = config;

  return (
    <section
      id="details"
      style={{
        padding: 'clamp(4.5rem, 9vh, 7rem) 0',
        background:
          'linear-gradient(180deg, #ffffff 0%, #fcf7f0 55%, #f7ece1 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '3.4rem' }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#9c7834',
              margin: '0 0 0.65rem',
            }}
          >
            The Royal Itinerary
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.95rem, 4.4vw, 3rem)',
              fontWeight: 500,
              color: '#4e0c1e',
              margin: '0 0 1.15rem',
            }}
          >
            Event Details
          </h2>
          <RoyalDivider />
        </motion.div>

        {/* Featured Editorial Bento — Red Velvet Venue Plaque + White Silk Schedule */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            alignItems: 'stretch',
            marginBottom: '1.5rem',
          }}
        >
          {/* Left: Plush Red Velvet Venue & Date Feature Plaque */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-surface"
            style={{
              borderRadius: 12,
              padding: 'clamp(2.2rem, 4.5vw, 3.2rem) clamp(1.5rem, 3.5vw, 2.5rem)',
              color: '#fcf6ee',
              border: '1px solid rgba(212, 175, 55, 0.65)',
              boxShadow: 'var(--shadow-velvet)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <span className="corner-ornament tl" />
            <span className="corner-ornament tr" />
            <span className="corner-ornament bl" />
            <span className="corner-ornament br" />

            <div style={{ position: 'relative', zIndex: 2 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.95rem',
                  borderRadius: 999,
                  border: '1px solid rgba(241, 220, 160, 0.45)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  marginBottom: '1.6rem',
                }}
              >
                <Crown size={13} color="#f1dca0" />
                <span
                  className="font-sans"
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#f1dca0',
                  }}
                >
                  Homecoming Venue
                </span>
              </div>

              <h3
                className="font-display gold-text-light"
                style={{
                  fontSize: 'clamp(1.55rem, 3.2vw, 2.2rem)',
                  fontWeight: 500,
                  lineHeight: 1.25,
                  margin: '0 0 0.75rem',
                }}
              >
                {event.venue}
              </h3>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  color: 'rgba(255, 246, 234, 0.85)',
                  marginBottom: '2rem',
                }}
              >
                <MapPin size={16} color="#d4af37" style={{ flexShrink: 0, marginTop: 4 }} />
                <p
                  className="font-serif"
                  style={{ fontSize: '1.12rem', margin: 0, lineHeight: 1.55 }}
                >
                  {event.address}
                </p>
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem',
                paddingTop: '1.4rem',
                borderTop: '1px solid rgba(212, 175, 55, 0.35)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 4 }}>
                  <CalendarHeart size={15} color="#f1dca0" />
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: 'rgba(241, 220, 160, 0.78)',
                    }}
                  >
                    Wedding Date
                  </span>
                </div>
                <p className="font-serif" style={{ fontSize: '1.14rem', margin: 0, fontWeight: 500 }}>
                  {event.dateDisplay}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: 4 }}>
                  <Clock3 size={15} color="#f1dca0" />
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: 'rgba(241, 220, 160, 0.78)',
                    }}
                  >
                    Guest Arrival
                  </span>
                </div>
                <p className="font-serif" style={{ fontSize: '1.14rem', margin: 0, fontWeight: 500 }}>
                  {event.arrivalTime}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Right: Crisp White Silk Dress Code + Palette Swatches + Special Request */}
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {/* Minimal Typographic Dress Code Card */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="silk-paper gold-double-frame"
              style={{
                borderRadius: 12,
                padding: 'clamp(1.8rem, 3.5vw, 2.4rem) clamp(1.35rem, 3vw, 2rem)',
                backgroundColor: '#ffffff',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.55rem',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Shirt size={13} color="#9c7834" />
                <span
                  className="font-sans"
                  style={{
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#9c7834',
                  }}
                >
                  Dress Code
                </span>
              </div>

              <h3
                className="font-script"
                style={{
                  fontSize: 'clamp(2.2rem, 4vw, 2.7rem)',
                  color: '#6e0f24',
                  lineHeight: 1.05,
                  margin: 0,
                }}
              >
                Evening Elegance
              </h3>

              <div
                style={{
                  width: 56,
                  height: 1,
                  background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
                  margin: '0.2rem auto',
                }}
              />

              <p
                className="font-serif"
                style={{
                  fontSize: '1.12rem',
                  fontStyle: 'italic',
                  color: '#4f2e38',
                  margin: 0,
                  letterSpacing: '0.02em',
                }}
              >
                {event.dressCode}
              </p>
            </motion.article>

            {/* Celebration Time & Hospitality Card */}
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: 12,
                padding: 'clamp(1.6rem, 3.2vw, 2.1rem)',
                background: '#ffffff',
                border: '1px solid rgba(176, 141, 87, 0.45)',
                borderLeft: '4px solid #6e0f24',
                boxShadow: '0 16px 38px -22px rgba(59, 16, 33, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Info size={17} color="#9c7834" />
                <span
                  className="font-sans"
                  style={{
                    fontSize: '0.64rem',
                    fontWeight: 600,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#6e0f24',
                  }}
                >
                  {event.specialNoteTitle} &bull; {event.celebrationTime}
                </span>
              </div>
              <p
                className="font-serif"
                style={{
                  fontSize: '1.08rem',
                  color: '#52343e',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {event.specialInstructions}
              </p>
            </motion.article>
          </div>
        </div>

        {/* Order of the Evening — Horizontal Royal Journey Ribbon */}
        {schedule && schedule.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="silk-paper gold-double-frame"
            style={{
              marginTop: '2.4rem',
              borderRadius: 12,
              padding: 'clamp(2.4rem, 5vw, 3.6rem) clamp(1rem, 3.5vw, 2.8rem)',
              backgroundColor: '#ffffff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <style>{`
              .horizontal-journey-wrap {
                position: relative;
                overflow-x: auto;
                padding: 0.5rem 0.25rem 1.25rem;
                scrollbar-width: thin;
                scrollbar-color: #d4af37 #f5ebdd;
              }
              .horizontal-journey-wrap::-webkit-scrollbar {
                height: 5px;
              }
              .horizontal-journey-wrap::-webkit-scrollbar-track {
                background: #f5ebdd;
                border-radius: 999px;
              }
              .horizontal-journey-wrap::-webkit-scrollbar-thumb {
                background: linear-gradient(90deg, #6e0f24, #d4af37);
                border-radius: 999px;
              }
              .horizontal-journey {
                position: relative;
                display: grid;
                grid-template-columns: repeat(4, minmax(175px, 1fr));
                gap: 0.75rem;
                min-width: 720px;
                padding: 0.25rem 0 0.5rem;
              }
              .horizontal-rail {
                position: absolute;
                top: 66px;
                left: 8%;
                right: 8%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #d4af37 14%, #6e0f24 50%, #d4af37 86%, transparent);
                z-index: 1;
              }
              .horizontal-step {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                z-index: 2;
                padding: 0 0.45rem;
              }
              .horizontal-time-text {
                height: 26px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 12px;
                padding: 0 0.85rem;
                border-radius: 999px;
                background: #6e0f24;
                border: 1px solid #d4af37;
                color: #f5e2a8;
                font-size: 0.7rem;
                font-weight: 600;
                letter-spacing: 0.14em;
                white-space: nowrap;
                box-shadow: 0 4px 12px -4px rgba(78, 10, 26, 0.4);
              }
              .horizontal-node {
                width: 52px;
                height: 52px;
                border-radius: 50%;
                background: linear-gradient(145deg, #fffdf9, #f7ebd3);
                border: 2px solid #d4af37;
                color: #6e0f24;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 0 0 6px #ffffff, 0 10px 22px -8px rgba(78, 10, 26, 0.35);
                transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, color 0.3s ease;
              }
              .horizontal-step:hover .horizontal-node {
                transform: scale(1.1);
                background: radial-gradient(circle at 35% 30%, #981f38, #54091b 82%);
                color: #f5e2a8;
              }
              .horizontal-label {
                margin-top: 1.05rem;
              }
              .swipe-hint {
                display: none;
              }
              @media (max-width: 900px) {
                .horizontal-journey-wrap {
                  scroll-snap-type: x mandatory;
                  -webkit-overflow-scrolling: touch;
                }
                .horizontal-step {
                  scroll-snap-align: center;
                }
                .swipe-hint {
                  display: block;
                  text-align: center;
                  margin-top: 0.65rem;
                  font-size: 0.62rem;
                  letter-spacing: 0.24em;
                  text-transform: uppercase;
                  color: #9c7834;
                }
              }
            `}</style>

            <span className="corner-ornament tl" />
            <span className="corner-ornament tr" />
            <span className="corner-ornament bl" />
            <span className="corner-ornament br" />

            <div style={{ textAlign: 'center', marginBottom: '2.4rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                <Sparkles size={14} color="#c59c30" />
                <span
                  className="font-sans"
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#9c7834',
                  }}
                >
                  {couple.monogram} Celebration
                </span>
              </div>
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(1.55rem, 3vw, 2.15rem)',
                  fontWeight: 500,
                  color: '#4e0c1e',
                  margin: 0,
                }}
              >
                Order of the Evening
              </h3>
            </div>

            <div className="horizontal-journey-wrap">
              <div className="horizontal-journey">
                <div className="horizontal-rail" aria-hidden="true" />

                {schedule.map((step, idx) => {
                  const meta = SCHEDULE_META[idx % SCHEDULE_META.length];
                  const Icon = meta.icon;
                  return (
                    <motion.div
                      key={step.time}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="horizontal-step"
                    >
                      <span className="font-sans horizontal-time-text">
                        {step.time}
                      </span>

                      <div className="horizontal-node">
                        <Icon size={21} strokeWidth={1.65} />
                      </div>

                      <div className="horizontal-label">
                        <h4
                          className="font-display"
                          style={{
                            fontSize: '1.12rem',
                            fontWeight: 600,
                            color: '#4e0c1e',
                            margin: '0 0 0.2rem',
                          }}
                        >
                          {step.title}
                        </h4>
                        <p
                          className="font-serif"
                          style={{
                            fontSize: '0.96rem',
                            fontStyle: 'italic',
                            color: '#73535c',
                            margin: 0,
                          }}
                        >
                          {meta.shortNote}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <p className="font-sans swipe-hint">Swipe horizontally to explore the evening &rarr;</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
