import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 600); // Wait for fade-out animation
          }, 400);
          return 100;
        }
        // Luxury brands load in structured, non-linear steps
        const step = Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-[#FBFBFB] select-none"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_75%)] pointer-events-none" />

          {/* Center Brand Identity - ONLY the name ENDT */}
          <div className="flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.2em", scale: 0.95 }}
              animate={{ opacity: 1, letterSpacing: "0.4em", scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-nexa font-black text-5xl md:text-7xl text-white tracking-[0.4em] mr-[-0.4em] select-none"
              style={{ fontFamily: '"Nexa Bold", "Nexa Heavy", "Nexa", sans-serif', fontWeight: 900 }}
            >
              ENDT
            </motion.h1>
            
            {/* Elegant tiny line indicator under the brand name to show activity in a luxury fashion format */}
            <div className="mt-8 w-12 h-[1px] bg-neutral-800 overflow-hidden relative">
              <motion.div 
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 w-1/2 bg-white"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
