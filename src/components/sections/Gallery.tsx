import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { PhotoCard } from '../ui/PhotoCard';

import cuteImg from '../../assets/cute.jpeg';
import cuteeeeImg from '../../assets/cuteeee.jpeg';
import hahahaImg from '../../assets/hahaha.jpeg';
import iLoveYouImg from '../../assets/i love you.jpeg';
const photos = [
  { id: 1, src: cuteImg, tilt: -5, caption: 'Cutie!' },
  { id: 2, src: cuteeeeImg, tilt: 3, caption: 'Super Cute' },
  { id: 3, src: hahahaImg, tilt: -2, caption: 'Haha 😝' },
  { id: 4, src: iLoveYouImg, tilt: 6, caption: 'Love u' },
];

export const Gallery = () => {
  return (
    <section className="py-20 px-4 relative z-10 max-w-5xl mx-auto overflow-hidden">
      <SectionTitle title="Our Gallery" subtitle="Sedikit dari banyaknya momen indah kita." />
      
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 px-4">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id} 
            initial={{ opacity: 0, scale: 0.8, rotate: photo.tilt * 2 }} 
            whileInView={{ opacity: 1, scale: 1, rotate: photo.tilt }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.5, delay: i * 0.1 }} 
            className="flex justify-center" 
          >
            <PhotoCard 
              src={photo.src} 
              alt={photo.caption} 
              caption={photo.caption} 
              tilt={0} 
              className="w-full max-w-[200px]"
            />
          </motion.div>
        ))}
      </div>
      
      {/* Decorative Stickers for Gallery */}
      <div className="absolute top-40 left-10 text-4xl opacity-70 rotate-[-15deg]">🎀</div>
      <div className="absolute bottom-20 right-10 text-4xl opacity-70 rotate-[20deg]">📸</div>
    </section>
  );
};
