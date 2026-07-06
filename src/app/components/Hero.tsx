"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import Image from "next/image";

/* ─── Tokens ─── */
const PLAYFAIR = "var(--font-playfair), Georgia, serif";
const INTER    = "var(--font-inter), system-ui, sans-serif";

/*
  DESIGN INTENT:
  ─────────────
  • Full-bleed cinematic image — bleeds to every edge, no rounding, no cards
  • Typography OVER the scene, not beside it — editorial, bottom-left anchor
  • Two-beat cinematic text reveal: "Sağlam El." then "Temiz Teslim."
  • Mouse → only subtle light-direction shift (overlay gradient moves 2%)
  • Scroll → very slight scale pull-back (1.0 → 1.04) on the image
  • Zero floating badges, zero glow rings, zero kalabalık
*/

export default function Hero() {
  /* ── Scroll parallax ── */
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Image: slight scale-back as you scroll (camera pull)
  const imgScale   = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  // Content fades and drifts up
  const contentY   = useTransform(scrollYProgress, [0, 0.8], ["0%", "-12%"]);
  const contentOp  = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  /* ── Mouse — light direction shift ── */
  const rawMX = useMotionValue(0.5); // 0..1
  const rawMY = useMotionValue(0.5);
  const mx = useSpring(rawMX, { stiffness: 40, damping: 25 });
  const my = useSpring(rawMY, { stiffness: 40, damping: 25 });

  // Light overlay shifts max ±2.5% with mouse
  const lightX = useTransform(mx, [0, 1], ["-2.5%", "2.5%"]);
  const lightY = useTransform(my, [0, 1], ["-2%", "2%"]);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    rawMX.set(e.clientX / window.innerWidth);
    rawMY.set(e.clientY / window.innerHeight);
  };

  /* ── Cinematic dust particles — very few, very slow ── */
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef   = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width  = window.innerWidth;
    const H = canvas.height = window.innerHeight;

    // Very few dust motes — only in the light beam (center-left)
    const MOTES = 18;
    const motes = Array.from({ length: MOTES }, () => ({
      x: 0.1 + Math.random() * 0.45,        // stays in left-center (light beam)
      y: 0.1 + Math.random() * 0.80,
      r: 0.7 + Math.random() * 1.4,
      op: 0.06 + Math.random() * 0.14,
      vx: (Math.random() - 0.5) * 0.008,
      vy: -0.002 - Math.random() * 0.006,
    }));

    const px = motes.map(m => ({ x: m.x, y: m.y }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      motes.forEach((m, i) => {
        px[i].x += m.vx;
        px[i].y += m.vy;
        if (px[i].y < -0.02) px[i].y = 1.02;
        if (px[i].x < 0.05)  px[i].x = 0.55;
        if (px[i].x > 0.55)  px[i].x = 0.05;

        ctx.save();
        ctx.globalAlpha = m.op;
        ctx.fillStyle   = "#E8C890";
        ctx.beginPath();
        ctx.arc(px[i].x * W, px[i].y * H, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [mounted]);

  /* ── Text reveal timing ──
     Line 1: "Sağlam El."   → enters at 0.9 s
     Line 2: "Temiz Teslim." → enters at 2.1 s
     Eyebrow              → enters at 0.4 s
     Subline + CTA        → enters at 3.2 s
  */

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "600px", background: "#080603" }}
      onMouseMove={handleMouse}
    >

      {/* ══════════ BACKGROUND — full bleed cinematic image ══════════ */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imgScale, transformOrigin: "center center" }}
      >
        <Image
          src="/hero_master.png"
          alt="Marangoz ustası son vidayı sıkıyor"
          fill
          priority
          quality={90}
          className="object-cover"
          style={{
            objectPosition: "55% 50%",
            // Slight luminosity boost to preserve cinematic dark feel
            filter: "brightness(0.88) contrast(1.06) saturate(0.95)",
          }}
        />

        {/* Gradient — darkens top-left where text lives, preserves center */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                105deg,
                rgba(6,4,2,0.88)  0%,
                rgba(6,4,2,0.58)  38%,
                rgba(6,4,2,0.12)  62%,
                rgba(6,4,2,0.40) 100%
              )
            `,
          }}
        />

        {/* Bottom fade — natural transition to next section */}
        <div
          className="absolute bottom-0 inset-x-0"
          style={{
            height: "30%",
            background: "linear-gradient(to top, rgba(8,6,3,1) 0%, transparent 100%)",
          }}
        />

        {/* Top fade */}
        <div
          className="absolute top-0 inset-x-0"
          style={{
            height: "18%",
            background: "linear-gradient(to bottom, rgba(8,6,3,0.7) 0%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* ══════════ MOUSE LIGHT — single subtle directional overlay ══════════ */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ x: lightX, y: lightY }}
      >
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "20%",
            width: "55%",
            height: "70%",
            background: "radial-gradient(ellipse at 40% 40%, rgba(220,145,50,0.06) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* ══════════ DUST CANVAS ══════════ */}
      {mounted && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-[2] pointer-events-none"
          aria-hidden
        />
      )}

      {/* ══════════ MAIN CONTENT ══════════ */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col justify-end"
        style={{ y: contentY, opacity: contentOp }}
      >
        <div className="px-8 md:px-16 lg:px-24 pb-16 md:pb-20 lg:pb-24 max-w-screen-xl">

          {/* Eyebrow — thin line + label */}
          <motion.div
            className="flex items-center gap-4 mb-8 md:mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          >
            <div
              style={{
                width: 32,
                height: 1,
                background: "rgba(232,93,4,0.7)",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: INTER,
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.38em",
                color: "rgba(255,255,255,0.38)",
                textTransform: "uppercase",
              }}
            >
              İstanbul · 20+ Yıl
            </span>
          </motion.div>

          {/* ── HEADLINE — two-beat cinematic reveal ── */}
          <div className="overflow-hidden mb-1">
            <motion.div
              initial={{ y: "104%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1.1,
                delay: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h1
                className="leading-none font-black text-white"
                style={{
                  fontFamily: PLAYFAIR,
                  fontSize: "clamp(56px, 9.5vw, 128px)",
                  letterSpacing: "-0.02em",
                }}
              >
                Sağlam El.
              </h1>
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "104%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1.1,
                delay: 2.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h1
                className="leading-none font-black"
                style={{
                  fontFamily: PLAYFAIR,
                  fontSize: "clamp(56px, 9.5vw, 128px)",
                  letterSpacing: "-0.02em",
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                Temiz Teslim.
              </h1>
            </motion.div>
          </div>

          {/* ── Subline + CTA — single row ── */}
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 mt-10 md:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 3.2, ease: "easeOut" }}
          >
            <p
              style={{
                fontFamily: INTER,
                fontSize: "clamp(14px, 1.4vw, 16px)",
                color: "rgba(255,255,255,0.32)",
                lineHeight: 1.75,
                maxWidth: 340,
              }}
            >
              Komisyonsuz, doğrudan usta ile.
              Her iş son vidasına kadar özenle teslim edilir.
            </p>

            <a
              href="https://wa.me/905369754437"
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-cta"
              className="group flex items-center gap-3 flex-shrink-0"
              style={{
                fontFamily: INTER,
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: "rgba(255,255,255,0.80)",
              }}
            >
              {/* Ember dot */}
              <span
                className="flex-shrink-0"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#E85D04",
                  boxShadow: "0 0 10px rgba(232,93,4,0.5)",
                  display: "inline-block",
                  transition: "box-shadow 0.3s ease",
                }}
              />
              <span
                className="underline-ember"
                style={{
                  backgroundImage: "linear-gradient(rgba(232,93,4,0.7), rgba(232,93,4,0.7))",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "0% 1px",
                  backgroundPosition: "0 100%",
                  transition: "background-size 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLSpanElement).style.backgroundSize = "100% 1px";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLSpanElement).style.backgroundSize = "0% 1px";
                }}
              >
                WhatsApp ile fiyat al
              </span>
              <svg
                className="group-hover:translate-x-1 transition-transform duration-300"
                width="14" height="14" fill="none"
                stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <a
              href="#services"
              id="hero-services-cta"
              className="group flex items-center gap-3 flex-shrink-0"
              style={{
                fontFamily: INTER,
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "rgba(255,255,255,0.30)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.60)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.30)";
              }}
            >
              Hizmetleri gör
              <svg
                className="group-hover:translate-x-0.5 transition-transform duration-300"
                width="12" height="12" fill="none"
                stroke="currentColor" strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* ══════════ SCROLL INDICATOR — minimal ══════════ */}
      <motion.div
        className="absolute right-8 md:right-12 bottom-10 z-20 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.8, duration: 1.0, ease: "easeOut" }}
        aria-hidden
      >
        <div
          style={{
            width: 1,
            height: 56,
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.18))",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "40%",
              background: "linear-gradient(to bottom, rgba(232,93,4,0.7), transparent)",
            }}
            animate={{ y: ["-100%", "260%"] }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              ease: "easeInOut",
              repeatDelay: 0.6,
            }}
          />
        </div>
        <span
          style={{
            fontSize: "9px",
            letterSpacing: "0.35em",
            color: "rgba(255,255,255,0.18)",
            textTransform: "uppercase",
            fontFamily: INTER,
            writingMode: "vertical-rl",
          }}
        >
          Keşfet
        </span>
      </motion.div>

    </section>
  );
}
