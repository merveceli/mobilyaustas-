"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hammer, Ruler, PenTool, Wrench, CircleDashed } from "lucide-react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Sadece ilk ziyarette göstermek için session storage kullanılabilir,
    // ancak geliştirme aşamasında her zaman görmek isteyebiliriz.
    // Şimdilik her yenilemede görelim (gerekirse production'da koşula bağlanabilir).
    
    // 3.5 saniye sonra gizle
    const timer = setTimeout(() => setIsVisible(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    setIsVisible(false);
  };

  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; scale: number; yAnim: number; xAnim: number; duration: number }>>([]);

  useEffect(() => {
    // Generate random values once on mount to avoid impure functions in render
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    const p = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * width - width / 2,
      y: Math.random() * height - height / 2,
      scale: Math.random() * 0.5 + 0.5,
      yAnim: Math.random() * -100 - 50,
      xAnim: (Math.random() - 0.5) * 50,
      duration: 2 + Math.random() * 1.5,
    }));
    
    setParticles(p);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onClick={handleSkip}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050403] overflow-hidden cursor-pointer"
        >
          {/* Arka plan loş ışığı */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff9a3d10] via-transparent to-transparent opacity-50"
          />

          {/* Uçuşan talaş parçacıkları */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-1 h-1 bg-[#D4A373] rounded-full opacity-40 blur-[1px]"
              initial={{ x: p.x, y: p.y, scale: p.scale }}
              animate={{
                y: [null, p.yAnim],
                x: [null, p.xAnim],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          {/* Aletlerin Belirmesi */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Ortadaki Parlama (Aletleri yutacak sıcak ışık) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 8], opacity: [0, 0.5, 1] }}
              transition={{ delay: 1.6, duration: 1, ease: "easeIn" }}
              className="absolute w-64 h-64 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FF7A00] via-[#FF7A0050] to-transparent rounded-full mix-blend-screen blur-xl"
            />

            {/* Aletler */}
            <motion.div
              className="absolute flex items-center justify-center gap-6 text-[#A09A92]"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0, scale: 1.1 }}
              transition={{ delay: 1.8, duration: 0.4 }}
            >
              {[Hammer, Ruler, PenTool, Wrench, CircleDashed].map((Icon, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0, rotate: -15 + index * 10 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                >
                  <Icon size={40} strokeWidth={1.5} className="drop-shadow-lg" />
                </motion.div>
              ))}
            </motion.div>

            {/* LOGO ve SLOGAN */}
            <motion.div
              className="absolute flex flex-col items-center text-center z-10"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white font-playfair drop-shadow-[0_0_15px_rgba(255,122,0,0.5)]">
                RECEP USTA
              </h1>
              <p className="mt-4 text-[#FFD6A5] text-xs md:text-sm tracking-[0.2em] font-medium uppercase drop-shadow-md">
                Sağlam İşçilik &bull; Temiz Teslim &bull; Güvenilir Hizmet
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
