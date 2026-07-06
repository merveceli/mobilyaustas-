"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hammer, Wrench, Ruler, PenTool, Square, PenLine } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  delay: number;
  dur: number;
  rot: number;
  bg: string;
}

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    // Generate organic dust particles on client
    setParticles(
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: 5 + Math.random() * 90,
        y: 10 + Math.random() * 90,
        w: 2 + Math.random() * 6,
        h: 1 + Math.random() * 2,
        delay: Math.random() * 1.5,
        dur: 1.5 + Math.random() * 2.5,
        rot: Math.random() * 360,
        bg: `rgba(${220 + Math.random() * 35}, ${180 + Math.random() * 40}, ${100 + Math.random() * 40}, ${0.2 + Math.random() * 0.4})`,
      }))
    );
    setMounted(true);
  }, []);

  const handleSkip = useCallback(() => {
    setSkipped(true);
    setTimeout(onComplete, 800); // Wait for exit animation
  }, [onComplete]);

  useEffect(() => {
    if (skipped) return;
    // Total sequence: 3 seconds before triggering exit
    const t = setTimeout(() => {
      setSkipped(true);
      setTimeout(onComplete, 800);
    }, 3000); 
    return () => clearTimeout(t);
  }, [skipped, onComplete]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!skipped && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] bg-[#030202] flex items-center justify-center overflow-hidden cursor-pointer"
          onClick={handleSkip}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Dust Particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.w,
                height: p.h,
                background: p.bg,
                rotate: p.rot,
              }}
              animate={{
                y: [0, -100 - Math.random() * 80],
                x: [0, (Math.random() - 0.5) * 50],
                opacity: [0, 1, 0],
                rotate: [p.rot, p.rot + (Math.random() > 0.5 ? 180 : -180)],
                scale: [1, 0.4],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Cinematic Container */}
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Toolbox & Tools Sequence */}
            <motion.div
              className="absolute z-10 flex flex-col items-center"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ 
                scale: [0.85, 1, 1.1], 
                opacity: [0, 1, 1, 0],
                y: [30, 0, 5, 5]
              }}
              transition={{ 
                times: [0, 0.2, 0.7, 1], // Fade out starts at 70% of 2s = 1.4s
                duration: 2.0, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              style={{ perspective: 1200 }}
            >
              {/* Toolbox Handle */}
              <motion.div 
                className="w-24 h-6 border-t-4 border-x-4 border-[#1F1610] rounded-t-lg mb-[-4px] z-0 shadow-inner" 
              />

              <div className="relative w-72 h-20">
                {/* Tools Inside Base */}
                <div className="absolute bottom-0 w-full h-20 bg-gradient-to-b from-[#110C08] to-[#1F1610] rounded-b-xl border-x border-b border-white/10 shadow-2xl flex items-end justify-center pb-3 gap-3 px-4 z-10 overflow-hidden">
                  
                  {/* Dim inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#E85D04]/5 opacity-50" />

                  {/* Arranged Tools */}
                  <div className="relative flex items-end gap-3 z-10">
                    {[Hammer, Wrench, Ruler, Square, PenLine].map((Icon, i) => (
                      <motion.div 
                        key={i} 
                        className="relative text-zinc-500"
                        initial={{ y: 20, opacity: 0, rotate: -10 + i * 5 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: "easeOut" }}
                      >
                        <Icon className="w-8 h-8 drop-shadow-2xl" strokeWidth={1.5} />
                      </motion.div>
                    ))}

                    {/* Shimmer sweep over tools */}
                    <motion.div 
                      className="absolute inset-0 top-[-20px] bottom-[-20px] bg-gradient-to-r from-transparent via-white to-transparent opacity-60 mix-blend-color-dodge skew-x-[20deg]"
                      initial={{ x: "-100%", width: "40%" }}
                      animate={{ x: "400%" }}
                      transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
                    />
                  </div>

                  {/* Deep orange light rising from inside */}
                  <motion.div 
                    className="absolute bottom-0 w-full h-2 bg-[#E85D04] blur-xl opacity-0"
                    animate={{ opacity: [0, 0.8, 1], height: [2, 60, 200] }}
                    transition={{ delay: 1.1, duration: 0.6, ease: "easeIn" }}
                  />
                </div>

                {/* Toolbox Lid (Opens upward) */}
                <motion.div 
                  className="absolute bottom-0 w-full h-20 bg-gradient-to-b from-[#2A1F18] to-[#1A120B] rounded-xl border border-white/10 origin-bottom z-20 flex items-center justify-between px-6 shadow-2xl"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: 110 }}
                  transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Metal Latches */}
                  <div className="w-5 h-8 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-sm border border-white/20 shadow-md flex flex-col items-center py-1 gap-1">
                    <div className="w-2 h-2 rounded-full bg-zinc-950" />
                    <div className="w-2 h-2 rounded-full bg-zinc-950" />
                  </div>
                  
                  {/* Center plaque */}
                  <div className="w-16 h-4 bg-zinc-900 rounded border border-white/10 opacity-50" />

                  <div className="w-5 h-8 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-sm border border-white/20 shadow-md flex flex-col items-center py-1 gap-1">
                    <div className="w-2 h-2 rounded-full bg-zinc-950" />
                    <div className="w-2 h-2 rounded-full bg-zinc-950" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Light Burst filling the screen */}
            <motion.div
              className="absolute z-20 rounded-full bg-[#E85D04] opacity-0 mix-blend-screen pointer-events-none"
              style={{ width: "10px", height: "10px", filter: "blur(20px)" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 250], opacity: [0, 0.9, 0] }}
              transition={{ delay: 1.3, duration: 1.2, ease: "easeIn" }}
            />

            {/* Text Reveal */}
            <motion.div
              className="absolute z-30 flex flex-col items-center pointer-events-none text-center"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: [0, 1, 1], scale: [0.95, 1, 1.02], y: [15, 0, 0] }}
              transition={{ delay: 1.6, duration: 1.4, ease: "easeOut" }}
            >
              <h1
                className="text-6xl md:text-8xl font-black tracking-tight leading-none text-white drop-shadow-[0_0_30px_rgba(232,93,4,0.4)]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                RECEP <span className="italic text-[#E85D04]">USTA</span>
              </h1>
              <motion.div 
                className="w-full h-px bg-gradient-to-r from-transparent via-[#E85D04]/60 to-transparent my-5"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.9, duration: 0.7, ease: "easeInOut" }}
              />
              <p className="text-[#9B8E82] text-[10px] md:text-xs tracking-[0.3em] uppercase font-medium drop-shadow-md">
                Sağlam İşçilik • Temiz Teslim • Güvenilir Hizmet
              </p>
            </motion.div>

          </div>

          {/* Vignette */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at center, transparent 30%, rgba(3,2,2,0.95) 100%)" }}
          />

          {/* Skip prompt */}
          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20 text-[10px] tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.5 }}
          >
            Geçmek için tıklayın
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
