"use client";

import { useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    tag: "IKEA PAX",
    title: "Gardırop Sistemi",
    beforeImg: "/before.png",
    afterImg: "/after.png",
    accent: "#E85D04",
  },
  {
    tag: "Özel Tasarım",
    title: "Mutfak Dolabı",
    beforeImg: "/before_kitchen.png",
    afterImg: "/after_kitchen.png",
    accent: "#C44D03",
  },
  {
    tag: "Çelik Kapı",
    title: "Kapı Montajı",
    beforeImg: "/before_door.png",
    afterImg: "/after_door.png",
    accent: "#E85D04",
  },
];

function BeforeAfterSlider({ project }: { project: typeof projects[0] }) {
  const [pct, setPct] = useState(52);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPct(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl cursor-col-resize select-none group"
      onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
      onMouseMove={(e) => { if (dragging.current) update(e.clientX); }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchStart={(e) => update(e.touches[0].clientX)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      {/* After layer (base) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.afterImg} alt="Sonrası" className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-90" />
      <span className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase text-white/90 bg-[#E85D04]/90 backdrop-blur-md px-3 py-1 rounded-full z-0">
        Sonrası
      </span>

      {/* Before layer (clipped) */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.beforeImg} alt="Öncesi" className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" />
        <span className="absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase text-white/80 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full z-10 border border-white/10">
          Öncesi
        </span>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/60 z-20 pointer-events-none"
        style={{ left: `${pct}%` }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-xl text-[#0F0D0A] font-black text-sm"
          style={{ boxShadow: `0 0 0 3px ${project.accent}` }}
        >
          ↔
        </div>
      </div>

      {/* Hover badge */}
      <div className="absolute inset-x-0 bottom-0 p-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none">
        <span
          className="text-white text-[11px] font-bold tracking-widest uppercase px-4 py-2 rounded-full backdrop-blur-md"
          style={{ background: project.accent }}
        >
          ✦ Recep Usta İşçiliği
        </span>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="portfolio" className="py-32 bg-[#0C0A07]" ref={ref}>
      <div className="container mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-20">
          <motion.p
            className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          >
            Referanslar
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              className="text-5xl md:text-7xl font-black text-white leading-none tracking-tight"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              Ustalık{" "}
              <span className="italic text-[#E85D04]">Eserleri</span>
            </motion.h2>
            <motion.p
              className="text-[#9B8E82] text-base max-w-xs leading-relaxed"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Sürükleyerek önce/sonra farkını görün. Her iş ölçülü, temiz teslim.
            </motion.p>
          </div>
        </div>

        {/* Grid — asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              className={`${i === 1 ? "md:mt-12" : ""} ${i === 2 ? "md:-mt-6" : ""}`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 + 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-4">
                <p className="text-[#9B8E82] text-xs tracking-widest uppercase mb-1">{p.tag}</p>
                <p className="text-white font-bold text-lg">{p.title}</p>
              </div>
              <BeforeAfterSlider project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
