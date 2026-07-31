import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { TypeAnimation } from 'react-type-animation';

export const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 relative z-10 max-w-2xl mx-auto flex flex-col items-center">
      <SectionTitle title="A Letter For You" subtitle="Pesan kecil dari hatiku." />
      
      <div className="mt-10 relative w-full h-[400px] flex items-center justify-center cursor-pointer" onClick={() => setIsOpen(true)}>
        <AnimatePresence>
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ scale: 0.9 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-accent-2 w-full max-w-sm h-64 rounded-lg shadow-lg relative flex items-center justify-center border-2 border-white/50 overflow-hidden"
            >
              {/* Envelope Flap */}
              <div className="absolute top-0 left-0 w-full h-0 border-l-[190px] border-l-transparent border-r-[190px] border-r-transparent border-t-[150px] border-t-accent-1 z-10 drop-shadow-md"></div>
              
              <div className="z-20 flex flex-col items-center gap-2">
                <span className="text-5xl">💌</span>
                <span className="font-handwriting text-xl text-text-main mt-4 bg-white/80 px-4 py-1 rounded-full">Tap to open</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="w-full h-full bg-[#fdfbf7] p-8 md:p-10 rounded-lg shadow-xl border border-gray-200 paper-texture overflow-y-auto"
            >
              <div className="font-handwriting text-2xl md:text-3xl text-gray-800 leading-relaxed tracking-wide">
                <TypeAnimation
                  sequence={[
                    "Dear Sayang,\n\n",
                    500,
                    "Dear Sayang,\n\nHappy Girlfriend Day! ❤️\n\n",
                    500,
                    "Dear Sayang,\n\nHappy Girlfriend Day! ❤️\n\nThank you for always being there for me. Kamu adalah kebahagiaan terbaik yang pernah kumiliki.\n\nI hope we can always create beautiful memories together, ketawa bareng, dan saling support dalam hal apapun.\n\nYou are the best thing that ever happened to me. I love you to the moon and back!\n\nWith all my heart,\nYour Boyfriend",
                  ]}
                  wrapper="div"
                  speed={40}
                  cursor={true}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
