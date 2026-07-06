"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollUI() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Spring-animated cursor position
  const cursorX = useSpring(0, { stiffness: 900, damping: 60 });
  const cursorY = useSpring(0, { stiffness: 900, damping: 60 });
  const ringX = useSpring(0, { stiffness: 120, damping: 22 });
  const ringY = useSpring(0, { stiffness: 120, damping: 22 });

  const rafRef = useRef<number | null>(null);
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!cursorVisible) setCursorVisible(true);
      cursorX.set(e.clientX - 5);
      cursorY.set(e.clientY - 5);
      ringX.set(e.clientX - 18);
      ringY.set(e.clientY - 18);
    };
    const onLeave = () => setCursorVisible(false);

    const handleScroll = () => {
      const el = document.documentElement;
      const scrollTop = window.scrollY;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      setScrollProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
      setShowBackTop(scrollTop > 600);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [cursorVisible, cursorX, cursorY, ringX, ringY]);

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[9997] h-[2px] bg-transparent">
        <motion.div
          className="h-full bg-[#E85D04] origin-left"
          style={{ scaleX: scrollProgress / 100 }}
        />
      </div>

      {/* Custom cursor — hidden on touch devices */}
      <motion.div
        className="fixed pointer-events-none z-[9999] w-[10px] h-[10px] rounded-full bg-[#E85D04] mix-blend-multiply hidden md:block"
        style={{ x: cursorX, y: cursorY, opacity: cursorVisible ? 1 : 0 }}
        transition={{ duration: 0 }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9998] w-[36px] h-[36px] rounded-full border border-[rgba(232,93,4,0.35)] hidden md:block"
        style={{ x: ringX, y: ringY, opacity: cursorVisible ? 1 : 0 }}
      />

      {/* Back to top */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            className="fixed bottom-24 right-6 z-50 w-11 h-11 bg-[#0F0D0A] hover:bg-[#E85D04] text-white rounded-full flex items-center justify-center shadow-xl border border-white/10 transition-colors duration-300"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            aria-label="Yukarı çık"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
