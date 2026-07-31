import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa';

import perfectMp3 from '../../assets/Ed Sheeran - Perfect.mp3';
export const Playlist = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setCurrentTime(formatTime(current));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(formatTime(audioRef.current.duration));
    }
  };

  return (
    <section className="py-20 px-4 relative z-10 max-w-3xl mx-auto">
      <SectionTitle title="Our Playlist" subtitle="Lagu-lagu yang mengingatkanku padamu." />
      
      {/* Audio Element */}
      <audio 
        ref={audioRef}
        src={perfectMp3} 
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="mt-12 flex justify-center">
        <motion.div 
          className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-white flex flex-col md:flex-row items-center gap-8 w-full max-w-lg cursor-pointer"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          onClick={togglePlay}
        >
          {/* Vinyl Record */}
          <div className="relative w-32 h-32 shrink-0">
            <motion.div 
              className="w-full h-full rounded-full bg-gray-900 border-4 border-gray-800 flex items-center justify-center shadow-inner"
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              {/* Inner label */}
              <div className="w-12 h-12 rounded-full bg-accent-1 border-2 border-accent-2 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </div>
              
              {/* Vinyl grooves */}
              <div className="absolute inset-0 rounded-full border border-gray-700 m-2"></div>
              <div className="absolute inset-0 rounded-full border border-gray-700 m-5"></div>
              <div className="absolute inset-0 rounded-full border border-gray-700 m-8"></div>
            </motion.div>
            
            {/* Play Button Overlay */}
            <div className="absolute -bottom-2 -right-2 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center text-accent-1 text-sm hover:scale-110 transition-transform">
              {isPlaying ? <FaPause /> : <FaPlay />}
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1 w-full">
            <div className="flex items-center justify-center md:justify-start gap-2 text-accent-3 mb-1">
              <FaMusic size={12} className={isPlaying ? "animate-bounce" : ""} />
              <span className="text-xs font-bold uppercase tracking-widest">
                {isPlaying ? "Now Playing" : "Tap to Play"}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 font-heading mb-1">Perfect</h3>
            <p className="text-gray-500 font-medium">Ed Sheeran</p>
            
            {/* Progress bar */}
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-gray-400 w-8 text-right">{currentTime}</span>
              <div className="h-1.5 flex-1 bg-gray-200 rounded-full overflow-hidden relative">
                <div 
                  className="h-full bg-accent-1 absolute top-0 left-0 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-400 w-8">{duration}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
