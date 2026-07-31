import { motion } from 'framer-motion';
import { PhotoCard } from '../ui/PhotoCard';
import { Sticker } from '../ui/Sticker';
import favoritePersonImg from '../../assets/favorite_person.jpeg';
export const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10 py-20">
      <div className="relative w-full max-w-md mx-auto">
        {/* Placeholder Photo */}
        <motion.div
          initial={{ rotate: -5, opacity: 0, scale: 0.8 }}
          whileInView={{ rotate: -2, opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <PhotoCard 
            src={favoritePersonImg} 
            alt="Us" 
            caption="My favorite person 💖"
            tilt={-2}
          />
        </motion.div>
        
        {/* Stickers */}
        <Sticker icon="🐰" top="-20px" right="-10px" tilt={15} />
        <Sticker icon="✨" bottom="40px" left="-20px" tilt={-10} />
        <Sticker icon="📸" bottom="-15px" right="20px" tilt={5} />
      </div>

      <motion.div 
        className="mt-16 text-center max-w-lg"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium">
          "Every day bersamamu feels like a new page di buku favoritku."
        </p>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-gray-500 opacity-70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <span className="text-sm font-bold uppercase tracking-widest mb-2 font-heading">Scroll Down</span>
        <span className="text-2xl">👇</span>
      </motion.div>
    </section>
  );
};
