import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BIRTHDAY_DATA } from './data/birthdayData';
import { FloatingParticles } from './components/FloatingParticles';
import { FloatingAudioPlayer } from './components/FloatingAudioPlayer';
import { Navbar } from './components/Navbar';
import { OpeningExperience } from './components/OpeningExperience';
import { Scene1BirthdayReveal } from './components/Scene1BirthdayReveal';
import { Scene2PhotoGallery } from './components/Scene2PhotoGallery';
import { Scene3WhyILoveYou } from './components/Scene3WhyILoveYou';
import { Scene4MemoryTimeline } from './components/Scene4MemoryTimeline';
import { Scene5LoveLetter } from './components/Scene5LoveLetter';
import { Scene6RomanticQuiz } from './components/Scene6RomanticQuiz';
import { Scene7BirthdayCake } from './components/Scene7BirthdayCake';
import { Scene8FinalSurprise } from './components/Scene8FinalSurprise';
import { FinalScreen } from './components/FinalScreen';
import { triggerSideCannons } from './utils/confetti';

export function App() {
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [autoPlayTriggered, setAutoPlayTriggered] = useState<boolean>(false);

  const handleOpenSurprise = () => {
    setAutoPlayTriggered(true);
    setCurrentScene(1);
    triggerSideCannons();
  };

  const handleNextScene = () => {
    setCurrentScene((prev) => Math.min(prev + 1, 9));
    triggerSideCannons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectScene = (sceneIndex: number) => {
    setCurrentScene(sceneIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-rose-500 selection:text-white">
      
      {/* Floating Animated Particles & Balloons */}
      <FloatingParticles activeScene={currentScene} />

      {/* Top Floating Navbar (Active for Scenes 1 to 9) */}
      <Navbar
        currentScene={currentScene}
        totalScenes={9}
        onSelectScene={handleSelectScene}
        husbandName={BIRTHDAY_DATA.husbandName}
      />

      {/* Audio Controller */}
      <FloatingAudioPlayer
        bgMusicUrl={BIRTHDAY_DATA.bgMusicUrl}
        autoPlayTriggered={autoPlayTriggered}
      />

      {/* Main Experience Scenes Container */}
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          
          {/* SCENE 0: OPENING LANDING SCREEN */}
          {currentScene === 0 && (
            <motion.div
              key="scene-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <OpeningExperience
                onOpenSurprise={handleOpenSurprise}
                husbandName={BIRTHDAY_DATA.husbandName}
              />
            </motion.div>
          )}

          {/* SCENE 1: BIRTHDAY REVEAL */}
          {currentScene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.5 }}
            >
              <Scene1BirthdayReveal
                onNext={handleNextScene}
                husbandName={BIRTHDAY_DATA.husbandName}
                subheading={BIRTHDAY_DATA.revealSubheading}
                message={BIRTHDAY_DATA.revealMessage}
              />
            </motion.div>
          )}

          {/* SCENE 2: PHOTO GALLERY */}
          {currentScene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Scene2PhotoGallery
                photos={BIRTHDAY_DATA.photos}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 3: WHY I LOVE YOU CARDS */}
          {currentScene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Scene3WhyILoveYou
                cards={BIRTHDAY_DATA.loveCards}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 4: MEMORY TIMELINE */}
          {currentScene === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Scene4MemoryTimeline
                events={BIRTHDAY_DATA.timeline}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 5: INTERACTIVE LOVE LETTER */}
          {currentScene === 5 && (
            <motion.div
              key="scene-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Scene5LoveLetter
                letter={BIRTHDAY_DATA.loveLetter}
                husbandName={BIRTHDAY_DATA.husbandName}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 6: ROMANTIC QUIZ */}
          {currentScene === 6 && (
            <motion.div
              key="scene-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Scene6RomanticQuiz
                questions={BIRTHDAY_DATA.quiz}
                husbandName={BIRTHDAY_DATA.husbandName}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 7: BIRTHDAY CAKE WISH */}
          {currentScene === 7 && (
            <motion.div
              key="scene-7"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <Scene7BirthdayCake
                wishMessage={BIRTHDAY_DATA.cakeWishMessage}
                husbandName={BIRTHDAY_DATA.husbandName}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 8: THE FINAL GIFT SURPRISE */}
          {currentScene === 8 && (
            <motion.div
              key="scene-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <Scene8FinalSurprise
                finalData={BIRTHDAY_DATA.finalSurprise}
                husbandName={BIRTHDAY_DATA.husbandName}
                onNext={handleNextScene}
              />
            </motion.div>
          )}

          {/* SCENE 9: FINAL SCREEN */}
          {currentScene === 9 && (
            <motion.div
              key="scene-9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <FinalScreen
                husbandName={BIRTHDAY_DATA.husbandName}
                senderName={BIRTHDAY_DATA.senderName}
                onRestart={() => handleSelectScene(0)}
                onJumpToScene={handleSelectScene}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

    </div>
  );
}

export default App;
