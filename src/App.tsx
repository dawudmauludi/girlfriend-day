import { useState, useEffect } from 'react';
import { Howl } from 'howler';
import { AnimatePresence, motion } from 'framer-motion';

// Global
import { FloatingElements } from './components/FloatingElements';

// Sections
import { OpeningScreen } from './components/sections/OpeningScreen';
import { HeroSection } from './components/sections/HeroSection';
import { OurStory } from './components/sections/OurStory';
import { Gallery } from './components/sections/Gallery';
import { LittleThings } from './components/sections/LittleThings';
import { LoveLetter } from './components/sections/LoveLetter';
import { Playlist } from './components/sections/Playlist';
import { FinalSurprise } from './components/sections/FinalSurprise';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [sound, setSound] = useState<Howl | null>(null);

  useEffect(() => {
    // Inisialisasi audio (Ganti src dengan link lagu favorit kamu)
    const bgMusic = new Howl({
      src: [''], 
      loop: true,
      volume: 0.5,
    });
    setSound(bgMusic);

    return () => {
      bgMusic.unload();
    };
  }, []);

  const handleOpenGift = () => {
    setIsOpened(true);
    if (sound) {
      sound.play();
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-main overflow-x-hidden selection:bg-accent-1 selection:text-text-main">
      <FloatingElements />
      
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <OpeningScreen key="opening" onOpen={handleOpenGift} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10 w-full"
          >
            <HeroSection />
            <OurStory />
            <Gallery />
            <LittleThings />
            <LoveLetter />
            <Playlist />
            <FinalSurprise />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
