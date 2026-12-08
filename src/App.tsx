import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { BirthdayCake } from './components/BirthdayCake';
import { BirthdayReveal } from './components/BirthdayReveal';
import { FinalCelebration } from './components/FinalCelebration';
import { Fireworks } from './components/Fireworks';
import { FunnySection } from './components/FunnySection';
import { GiftBox } from './components/GiftBox';
import { IntroScreen } from './components/IntroScreen';
import { MemorySection } from './components/MemorySection';
import { MusicPlayer } from './components/MusicPlayer';
import { Navigation } from './components/Navigation';
import { PersonalLetter } from './components/PersonalLetter';
import { PhotoGallery } from './components/PhotoGallery';
import { useBirthday } from './hooks/useBirthday';
import { useMusic } from './hooks/useMusic';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  const birthday = useBirthday();
  const music = useMusic();

  const triggerCelebrationBurst = useCallback(() => {
    setBurstTrigger((prev) => prev + 1);
  }, []);

  const handleReveal = useCallback(() => {
    setHasEntered(true);
    triggerCelebrationBurst();
    void music.play();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [music, triggerCelebrationBurst]);

  const handleReplay = useCallback(() => {
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExplore = useCallback(() => {
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070606] text-[#f8f3e9]">
        {/* Persistent Canvas Particle / Fireworks Layer */}
        <Fireworks
          active={true}
          showAmbientParticles={true}
          showFireworks={hasEntered}
          showConfetti={hasEntered && birthday.isBirthdayToday}
          burstTrigger={burstTrigger}
        />

        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <IntroScreen key="intro-screen" onReveal={handleReveal} />
          ) : (
            <div key="main-experience" className="relative z-20">
              <Navigation />

              <main>
                <BirthdayReveal
                  birthday={birthday}
                  onExploreClick={handleExplore}
                />
                <PhotoGallery />
                <MemorySection />
                <FunnySection />
                <PersonalLetter />
                <BirthdayCake onCelebrate={triggerCelebrationBurst} />
                <GiftBox onCelebrate={triggerCelebrationBurst} />
                <FinalCelebration onReplay={handleReplay} />
              </main>

              <MusicPlayer music={music} />
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
