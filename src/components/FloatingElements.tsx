import { motion } from 'framer-motion';

export const FloatingElements = () => {
  const elements = [
    { id: 1, type: '❤️', x: 10, y: 20, size: 'text-2xl', delay: 0, duration: 6 },
    { id: 2, type: '✨', x: 85, y: 15, size: 'text-3xl', delay: 1, duration: 8 },
    { id: 3, type: '🌸', x: 20, y: 80, size: 'text-4xl', delay: 2, duration: 7 },
    { id: 4, type: '☁️', x: 75, y: 75, size: 'text-5xl', delay: 0.5, duration: 10 },
    { id: 5, type: '🎀', x: 50, y: 10, size: 'text-3xl', delay: 3, duration: 9 },
    { id: 6, type: '✨', x: 15, y: 50, size: 'text-2xl', delay: 1.5, duration: 6 },
    { id: 7, type: '❤️', x: 90, y: 50, size: 'text-3xl', delay: 2.5, duration: 7 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className={`absolute ${el.size} opacity-40`}
          initial={{ top: `${el.y}%`, left: `${el.x}%`, y: 0 }}
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut"
          }}
        >
          {el.type}
        </motion.div>
      ))}
    </div>
  );
};
