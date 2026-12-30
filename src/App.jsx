import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { invitationConfig } from './config/invitationConfig';
import LoadingScreen from './components/LoadingScreen';
import OpeningScene from './components/OpeningScene';
import HeroInvitation from './components/HeroInvitation';
import CountdownSection from './components/CountdownSection';
import EventDetailsSection from './components/EventDetailsSection';
import GallerySection from './components/GallerySection';
import RsvpSection from './components/RsvpSection';
import ThankYouFooter from './components/ThankYouFooter';
import AmbientPetals from './components/AmbientPetals';
import FloatingControls from './components/FloatingControls';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Brief graceful loading screen while fonts & 3D scene initialize
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, []);

  const handleToggleMute = () => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleEnterInvitation = () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplay = () => {
    setHasEntered(false);
    setSceneKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            monogram={invitationConfig.couple.monogram}
            brand={invitationConfig.branding.name}
          />
        )}
      </AnimatePresence>

      {/* First Page: Luxury 3D Red Velvet Invitation Box Opening Scene */}
      <AnimatePresence mode="wait">
        {!hasEntered && (
          <OpeningScene
            key={`opening-${sceneKey}`}
            config={invitationConfig}
            onEnterInvitation={handleEnterInvitation}
            onReady={() => setIsLoading(false)}
          />
        )}
      </AnimatePresence>

      {/* Second Page: Main Homecoming Invitation */}
      <AnimatePresence>
        {hasEntered && (
          <motion.main
            key="main-invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', background: '#fcfaf7' }}
          >
            {/* Delicate floating rose petals & golden dust across main page */}
            <AmbientPetals theme="light" density="normal" />

            <HeroInvitation config={invitationConfig} />
            <CountdownSection config={invitationConfig} />
            <EventDetailsSection config={invitationConfig} />
            <GallerySection config={invitationConfig} />
            <RsvpSection config={invitationConfig} />
            <ThankYouFooter config={invitationConfig} />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Persistent Music Toggle & Replay Box Button */}
      <FloatingControls
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        showReplay={hasEntered}
        onReplay={handleReplay}
        darkTheme={!hasEntered}
      />
    </div>
  );
}
