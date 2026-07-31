import { motion } from 'framer-motion';

interface StickerProps {
  icon: React.ReactNode;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  tilt?: number;
  className?: string;
}

export const Sticker: React.FC<StickerProps> = ({ icon, top, left, right, bottom, tilt = 0, className = '' }) => {
  return (
    <motion.div
      initial={{ rotate: tilt }}
      whileHover={{ scale: 1.1, rotate: tilt + 10 }}
      className={`absolute z-20 text-4xl drop-shadow-sm ${className}`}
      style={{ top, left, right, bottom, rotate: tilt }}
    >
      {icon}
    </motion.div>
  );
};
