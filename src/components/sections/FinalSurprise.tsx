import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Button } from '../ui/Button';

export const FinalSurprise = () => {
  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center p-4 relative z-10 mt-20 mb-10">
      <motion.div
        className="bg-white/40 backdrop-blur-lg border border-white/60 p-10 md:p-16 rounded-3xl shadow-xl text-center max-w-2xl w-full"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="text-6xl mb-6 inline-block"
          whileHover={{ scale: 1.2, rotate: 10 }}
        >
          🐻
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-6 font-heading drop-shadow-sm">
          Happy Girlfriend Day! ❤️
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-700 font-handwriting mb-10 leading-relaxed">
          Thank you for always being with me.<br/>
          I Love You infinitely.
        </p>
        
        <Button onClick={triggerConfetti} variant="primary" className="mx-auto text-xl px-8 py-4">
          Click Me ❤️
        </Button>
      </motion.div>
    </section>
  );
};
