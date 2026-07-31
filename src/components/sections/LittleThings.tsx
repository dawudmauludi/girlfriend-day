import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { FaHeart } from 'react-icons/fa';

const littleThings = [
  "Your sweet smile yang selalu bikin tenang",
  "Tawamu yang menular like beautiful music",
  "Kebaikan hatimu, your genuine kindness to everyone",
  "Supportmu yang gak pernah putus, thank you for always being there",
  "Cara kamu ngambek yang malah lucu, your cute little grumpy face",
  "Ketulusanmu dalam menyayangiku, your sincerity in loving me"
];

export const LittleThings = () => {
  return (
    <section className="py-20 px-4 relative z-10 max-w-3xl mx-auto">
      <SectionTitle title="Little Things I Love" subtitle="Hal-hal kecil tentangmu yang selalu aku syukuri." />
      
      <div className="mt-12 flex flex-col gap-4">
        {littleThings.map((thing, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-sm p-4 md:p-6 rounded-2xl shadow-sm border border-white/60 flex items-center gap-4 hover:scale-[1.02] transition-transform"
          >
            <div className="text-accent-1 text-2xl flex-shrink-0">
              <FaHeart />
            </div>
            <p className="text-lg md:text-xl text-gray-700 font-medium font-handwriting tracking-wide">
              {thing}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
