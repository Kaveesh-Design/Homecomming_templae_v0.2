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
        padding: 'clamp(4.5rem, 8vh, 6.5rem) 0',
        background: 'linear-gradient(180deg, #fcf7f0 0%, #f7ece1 100%)',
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
            Captured Memories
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
            Our Beautiful Journey
          </h2>
          <RoyalDivider />
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.6rem',
          }}
        >
          {gallery.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              style={{
                appearance: 'none',
                background: '#ffffff',
                border: '1px solid rgba(176, 141, 87, 0.52)',
                padding: 12,
                borderRadius: 6,
                boxShadow: '0 18px 42px -22px rgba(59, 16, 33, 0.3)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'box-shadow 0.35s ease',
              }}
              aria-label={`View photo: ${item.title}`}
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '4 / 5',
                  overflow: 'hidden',
                  borderRadius: 3,
                  border: '1px solid rgba(110, 15, 36, 0.16)',
                  background: '#f3e7d9',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, transparent 58%, rgba(42, 6, 16, 0.65) 100%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    color: '#fcf6ee',
                  }}
                >
                  <div>
                    <span
                      className="font-sans"
                      style={{
                        display: 'block',
                        fontSize: '0.58rem',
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
                        fontSize: '1.15rem',
                        fontWeight: 500,
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <Expand size={15} color="#f1dca0" />
                </div>
              </div>
            </motion.button>
          ))}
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
                  padding: 10,
                  background: '#ffffff',
                  border: '1px solid rgba(212, 175, 55, 0.72)',
                  borderRadius: 6,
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
                    maxHeight: 'calc(72vh - 22px)',
                    objectFit: 'contain',
                    borderRadius: 2,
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
