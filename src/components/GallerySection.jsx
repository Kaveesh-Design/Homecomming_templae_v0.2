import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import RoyalDivider from './RoyalDivider';

export default function GallerySection({ config }) {
  const { gallery } = config;
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, gallery.length]);

  const activePhoto = selectedIndex !== null ? gallery[selectedIndex] : null;

  return (
    <section
      id="gallery"
      style={{
        padding: 'clamp(4.5rem, 9vh, 7rem) 0',
        background:
          'linear-gradient(180deg, #f7ece1 0%, #fffdf9 42%, #f9f1e7 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .luxury-collage-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          grid-auto-rows: 170px;
          gap: 1.25rem;
          max-width: 1120px;
          margin: 0 auto;
        }
        .collage-slot-0 { grid-column: 1 / span 5; grid-row: 1 / span 3; }
        .collage-slot-1 { grid-column: 6 / span 4; grid-row: 1 / span 2; }
        .collage-slot-2 { grid-column: 10 / span 3; grid-row: 1 / span 2; }
        .collage-slot-3 { grid-column: 6 / span 7; grid-row: 3 / span 2; }
        .collage-slot-4 { grid-column: 1 / span 5; grid-row: 4 / span 1; }

        .collage-frame {
          position: relative;
          width: 100%;
          height: 100%;
          appearance: none;
          background: transparent;
          border: none;
          padding: 0;
          border-radius: 6px;
          box-shadow: 0 20px 44px -22px rgba(59, 16, 33, 0.34);
          cursor: pointer;
          text-align: left;
          overflow: hidden;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease;
        }
        .collage-frame:hover {
          transform: translateY(-5px) scale(1.012);
          box-shadow: 0 28px 56px -22px rgba(78, 10, 26, 0.38), 0 0 22px rgba(212, 175, 55, 0.24);
          z-index: 4;
        }
        .collage-frame:hover .collage-img {
          transform: scale(1.06);
        }
        .collage-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (max-width: 900px) {
          .luxury-collage-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 210px;
            gap: 0.9rem;
          }
          .collage-slot-0 { grid-column: 1 / span 2; grid-row: span 2; }
          .collage-slot-1 { grid-column: 1 / span 1; grid-row: span 1; }
          .collage-slot-2 { grid-column: 2 / span 1; grid-row: span 1; }
          .collage-slot-3 { grid-column: 1 / span 2; grid-row: span 1; }
          .collage-slot-4 { grid-column: 1 / span 2; grid-row: span 1; }
          .collage-frame {
            padding: 0;
          }
        }

        @media (max-width: 520px) {
          .luxury-collage-grid {
            grid-auto-rows: 175px;
            gap: 0.7rem;
          }
        }
      `}</style>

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
            Captured Memories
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
            Our Beautiful Journey
          </h2>
          <RoyalDivider />
          <p
            className="font-serif"
            style={{
              fontSize: '1.12rem',
              fontStyle: 'italic',
              color: '#664952',
              margin: '1rem auto 0',
              maxWidth: 520,
            }}
          >
            A curated gallery of timeless moments leading to our Homecoming celebration.
          </p>
        </motion.div>

        {/* Luxury Editorial Collage Wrapper */}
        <div
          style={{
            position: 'relative',
          }}
        >
          <div className="luxury-collage-grid">
            {gallery.slice(0, 5).map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`collage-frame collage-slot-${idx}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.78, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                aria-label={`View photo: ${item.title}`}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    borderRadius: 6,
                    background: '#f2e4d5',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="collage-img"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(28,4,12,0.02) 45%, rgba(36,5,14,0.72) 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      padding: idx === 4 ? '0.65rem 0.9rem' : '0.95rem 1.05rem',
                      color: '#fcf6ee',
                    }}
                  >
                    <div>
                      <span
                        className="font-sans"
                        style={{
                          display: 'block',
                          fontSize: '0.56rem',
                          letterSpacing: '0.24em',
                          textTransform: 'uppercase',
                          color: '#f1dca0',
                          marginBottom: 2,
                        }}
                      >
                        {item.category}
                      </span>
                      <span
                        className="font-serif"
                        style={{
                          fontSize: idx === 0 ? '1.35rem' : '1.08rem',
                          fontWeight: 500,
                        }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        border: '1px solid rgba(241, 220, 160, 0.55)',
                        background: 'rgba(59, 10, 24, 0.45)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Expand size={13} color="#f1dca0" />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(20, 3, 9, 0.94)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 4vw, 2.5rem)',
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery"
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '1px solid rgba(212, 175, 55, 0.65)',
                background: 'rgba(78, 10, 26, 0.65)',
                color: '#f8eab8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
              }}
              aria-label="Previous photo"
              style={{
                position: 'absolute',
                left: 'clamp(10px, 3vw, 28px)',
                top: '50%',
                transform: 'translateY(-50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1px solid rgba(212, 175, 55, 0.6)',
                background: 'rgba(78, 10, 26, 0.55)',
                color: '#f8eab8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: 'min(860px, 88vw)',
                maxHeight: '86vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  borderRadius: 6,
                  overflow: 'hidden',
                  boxShadow: '0 28px 80px rgba(0, 0, 0, 0.65)',
                  maxHeight: '72vh',
                  display: 'flex',
                }}
              >
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '72vh',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <div style={{ textAlign: 'center', color: '#fcf6ee' }}>
                <p
                  className="font-sans"
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#f1dca0',
                    margin: '0 0 0.25rem',
                  }}
                >
                  {activePhoto.category} &bull; {selectedIndex + 1} / {gallery.length}
                </p>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.35rem', fontWeight: 500, margin: 0 }}
                >
                  {activePhoto.title}
                </h3>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev + 1) % gallery.length);
              }}
              aria-label="Next photo"
              style={{
                position: 'absolute',
                right: 'clamp(10px, 3vw, 28px)',
                top: '50%',
                transform: 'translateY(-50%)',
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1px solid rgba(212, 175, 55, 0.6)',
                background: 'rgba(78, 10, 26, 0.55)',
                color: '#f8eab8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
