import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';

import meetingImg from '../../assets/WhatsApp Image 2026-08-01 at 00.30.19.jpeg';
import firstDateImg from '../../assets/first_date.jpeg';
import foreverImg from '../../assets/forever.jpeg';
const timelineData = [
  {
    id: 1,
    date: 'Our First Meeting',
    desc: 'The day I realized kamu adalah orang yang tepat.',
    photo: meetingImg,
    icon: '☕',
    align: 'left'
  },
  {
    id: 2,
    date: 'First Date',
    desc: 'So much laughter dan obrolan yang gak ada habisnya.',
    photo: firstDateImg,
    icon: '🎬',
    align: 'right'
  },
  {
    id: 3,
    date: 'Today & Forever',
    desc: 'Making beautiful memories bersamamu, now and always.',
    photo: foreverImg,
    icon: '💍',
    align: 'left'
  }
];

export const OurStory = () => {
  return (
    <section className="py-20 px-4 relative z-10 max-w-4xl mx-auto">
      <SectionTitle title="Our Story" subtitle="How everything bermula..." />
      
      <div className="mt-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-accent-3 before:to-transparent">
        {timelineData.map((item, index) => (
          <motion.div 
            key={item.id}
            className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-16 last:mb-0`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* Timeline Icon */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-2 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-lg z-10">
              {item.icon}
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-white/60 backdrop-blur-sm shadow-sm border border-white/50 relative">
              <span className="absolute -top-3 -right-3 text-2xl rotate-12">📌</span>
              <div className="mb-3">
                <span className="font-bold text-accent-3">{item.date}</span>
              </div>
              <div className="mb-4 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                <img src={item.photo} alt={item.date} className="w-full h-auto" />
              </div>
              <p className="text-gray-700 font-medium">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
