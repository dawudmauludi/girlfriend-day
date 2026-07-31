import { motion } from 'framer-motion';

interface PhotoCardProps {
  src: string;
  alt: string;
  caption?: string;
  tilt?: number;
  className?: string;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ src, alt, caption, tilt = 0, className = '' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      initial={{ rotate: tilt }}
      className={`relative bg-white p-3 pb-8 rounded-sm shadow-md border border-gray-100 ${className}`}
      style={{ rotate: tilt }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 tape z-10"></div>
      <div className="overflow-hidden rounded-sm relative aspect-square bg-gray-100">
        <img src={src} alt={alt} className="object-cover w-full h-full" />
      </div>
      {caption && (
        <p className="font-handwriting text-2xl text-center mt-3 text-gray-700">{caption}</p>
      )}
    </motion.div>
  );
};
