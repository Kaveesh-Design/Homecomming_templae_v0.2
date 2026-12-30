import React from 'react';
import { motion } from 'framer-motion';
import {
  CalendarHeart,
  Clock3,
  Crown,
  MapPin,
  Shirt,
  Info,
  Navigation,
} from 'lucide-react';
import RoyalDivider from './RoyalDivider';

export default function EventDetailsSection({ config }) {
  const { event, schedule } = config;

  const cards = [
    {
      icon: CalendarHeart,
      title: 'Wedding Date',
      primary: event.dateDisplay,
      secondary: 'A cherished afternoon & evening celebration',
    },
    {
      icon: Clock3,
      title: 'Guest Arrival',
      primary: event.arrivalTime,
      secondary: 'Welcome refreshments & warm greetings',
    },
    {
      icon: Crown,
      title: 'Homecoming Celebration',
      primary: event.celebrationTime,
      secondary: 'Traditional welcome, toast & royal banquet',
    },
    {
      icon: MapPin,
      title: 'Venue',
      primary: event.venue,
      secondary: event.address,
    },
    {
      icon: Shirt,
      title: 'Dress Code',
      primary: event.dressCode,
      secondary: event.dressCodeNote,
    },
    {
      icon: Info,
      title: 'Special Instructions',
      primary: event.specialNoteTitle,
      secondary: event.specialInstructions,
    },
  ];

  return (
    <section
      id="details"
      style={{
        padding: 'clamp(4.5rem, 8vh, 6.5rem) 0',
        background: 'linear-gradient(180deg, #ffffff 0%, #fcf7f0 100%)',
        position: 'relative',
      }}
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '3.2rem' }}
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
            Celebration Guide
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.9rem, 4.2vw, 2.85rem)',
              fontWeight: 500,
              color: '#4e0c1e',
              margin: '0 0 1.2rem',
            }}
          >
            Event Details
          </h2>
          <RoyalDivider />
        </motion.div>

        {/* Event Info Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.35rem',
          }}
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(176, 141, 87, 0.38)',
                  borderTop: '3px solid #6e0f24',
                  borderRadius: 8,
                  padding: '2rem 1.65rem',
                  textAlign: 'center',
                  boxShadow: '0 14px 36px -22px rgba(59, 16, 33, 0.22)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.65rem',
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    border: '1px solid rgba(212, 175, 55, 0.72)',
                    background: 'linear-gradient(145deg, #fffaf0, #f5e6cf)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6e0f24',
                    marginBottom: '0.35rem',
                    boxShadow: '0 6px 18px rgba(212, 175, 55, 0.16)',
                  }}
                >
                  <Icon size={21} strokeWidth={1.6} />
                </div>

                <h3
                  className="font-sans"
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: '#9c7834',
                    margin: 0,
                  }}
                >
                  {card.title}
                </h3>

                <p
                  className="font-display"
                  style={{
                    fontSize: '1.28rem',
                    fontWeight: 600,
                    color: '#3b1021',
                    margin: 0,
                    lineHeight: 1.35,
                  }}
                >
                  {card.primary}
                </p>

                <p
                  className="font-serif"
                  style={{
                    fontSize: '1.04rem',
                    color: '#664952',
                    margin: 0,
                    lineHeight: 1.55,
                    maxWidth: 320,
                  }}
                >
                  {card.secondary}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Order of Events Timeline */}
        {schedule && schedule.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="gold-double-frame silk-paper"
            style={{
              marginTop: '3rem',
              padding: 'clamp(2rem, 4vw, 3rem) clamp(1.25rem, 4vw, 3rem)',
              backgroundColor: '#ffffff',
            }}
          >
            <h3
              className="font-display"
              style={{
                textAlign: 'center',
                fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)',
                fontWeight: 500,
                color: '#4e0c1e',
                margin: '0 0 2rem',
              }}
            >
              Order of the Evening
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1.5rem',
                textAlign: 'center',
              }}
            >
              {schedule.map((step) => (
                <div key={step.time} style={{ padding: '0 0.5rem' }}>
                  <span
                    className="font-sans"
                    style={{
                      display: 'inline-block',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      color: '#6e0f24',
                      padding: '0.28rem 0.8rem',
                      borderRadius: 999,
                      border: '1px solid rgba(212, 175, 55, 0.65)',
                      background: 'rgba(212, 175, 55, 0.08)',
                      marginBottom: '0.7rem',
                    }}
                  >
                    {step.time}
                  </span>
                  <h4
                    className="font-serif"
                    style={{
                      fontSize: '1.22rem',
                      fontWeight: 600,
                      color: '#3b1021',
                      margin: '0 0 0.3rem',
                    }}
                  >
                    {step.title}
                  </h4>
                  <p
                    className="font-sans"
                    style={{
                      fontSize: '0.76rem',
                      color: '#664952',
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-outline"
          >
            <Navigation size={14} />
            <span>Open Venue in Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
