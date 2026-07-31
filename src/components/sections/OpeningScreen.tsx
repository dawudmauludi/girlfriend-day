import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Sticker } from '../ui/Sticker';

interface OpeningScreenProps {
  onOpen: () => void;
}

export const OpeningScreen = ({ onOpen }: OpeningScreenProps) => {
  return (
    <motion.section 
      className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Cute Calendar Date */}
      <motion.div
        initial={{ scale: 0, y: -50 }}
        animate={{ scale: 1, y: 0, rotate: [-10, 5, -5, 0] }}
        transition={{ duration: 1.2, type: "spring", bounce: 0.5 }}
        className="mb-10 relative"
      >
        <div className="w-36 h-40 bg-[#fdfbf7] rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] border-2 border-white overflow-hidden flex flex-col transform -rotate-3 hover:rotate-0 transition-transform duration-300">
          {/* Kalender Header */}
          <div className="bg-blue-400 text-white font-bold py-2 text-center text-sm tracking-widest flex justify-between px-4 items-center">
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
            AUGUST
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
          </div>
          {/* Kalender Body */}
          <div className="flex-1 flex flex-col items-center justify-center bg-white relative">
            <span className="text-6xl font-bold font-heading leading-none text-blue-500 drop-shadow-sm">1</span>
            <span className="font-handwriting text-gray-500 mt-2 text-lg">2027</span>
          </div>
        </div>
        
        {/* Dekorasi Kalender */}
        <Sticker icon="🎀" top="-15px" right="-15px" tilt={20} />
        <Sticker icon="✨" bottom="10px" left="-20px" tilt={-15} />
        <Sticker icon="🌸" top="50%" right="-20px" tilt={10} />
      </motion.div>
      
      <motion.h1 
        className="text-4xl md:text-5xl font-bold text-center text-text-main mb-4 font-heading drop-shadow-sm"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Happy Girlfriend Day <span className="text-blue-400">❤️</span>
      </motion.h1>
      
      <motion.p 
        className="text-xl md:text-2xl text-gray-600 font-medium mb-10 text-center font-handwriting tracking-wider"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Just a little reminder untuk merayakan our special day.
      </motion.p>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Button onClick={onOpen} variant="primary">
          Open My Gift 🎁
        </Button>
      </motion.div>
    </motion.section>
  );
};
