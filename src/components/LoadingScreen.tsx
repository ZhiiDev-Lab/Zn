import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-zhes-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zhes-red/20 via-transparent to-transparent opacity-50 animate-pulse" />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative z-10 text-center"
          >
            <h1 className="text-7xl md:text-9xl font-gothic text-white tracking-widest neon-text mb-8">
              ZHES
            </h1>
            
            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mx-auto relative">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'easeInOut' }}
                className="absolute top-0 left-0 h-full bg-zhes-red-light shadow-[0_0_15px_rgba(255,26,26,0.8)]"
              />
            </div>
            <p className="mt-4 font-tech tracking-widest text-zhes-red-light uppercase text-sm animate-pulse">
              Initializing Core Systems...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
