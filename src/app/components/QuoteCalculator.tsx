"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const services = [
  { id: "kapi", label: "🚪 Kapı Montajı" },
  { id: "gardrop", label: "👔 Gardırop Kurulumu" },
  { id: "mutfak", label: "🍳 Mutfak Dolabı" },
  { id: "ofis", label: "💼 Ofis Mobilyası" },
  { id: "ozel", label: "📐 Özel Marangozluk" },
  { id: "diger", label: "🔧 Diğer" },
];

const sizes = [
  { id: "s", label: "1–2 parça" },
  { id: "m", label: "3–5 parça" },
  { id: "l", label: "6+ parça" },
];

const districts = [
  "Kadıköy","Beşiktaş","Şişli","Üsküdar","Ataşehir",
  "Bakırköy","Beyoğlu","Maltepe","Kartal","Pendik","Diğer",
];

export default function QuoteCalculator() {
  const [sel, setSel] = useState<string[]>([]);
  const [size, setSize] = useState("");
  const [dist, setDist] = useState("");
  const [note, setNote] = useState("");
  const [step, setStep] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const toggle = (id: string) =>
    setSel((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const send = () => {
    const msg = [
      "Merhaba Recep Abi, teklif almak istiyorum.",
      "",
      `🔧 *Hizmet:* ${sel.map((id) => services.find((s) => s.id === id)?.label).join(", ")}`,
      `📦 *Parça:* ${sizes.find((s) => s.id === size)?.label ?? "Belirtilmedi"}`,
      `📍 *İlçe:* ${dist || "Belirtilmedi"}`,
      note ? `📝 *Not:* ${note}` : "",
      "",
      "Uygun olduğunuzda dönebilirseniz harika olur. Teşekkürler!",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/905369754437?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const steps = [
    { n: 1, label: "Hizmet" },
    { n: 2, label: "Detay" },
    { n: 3, label: "Gönder" },
  ];

  return (
    <section id="quote" className="py-32 bg-[#0C0A07]" ref={ref}>
      <div className="container mx-auto px-6 md:px-10 max-w-3xl">
        {/* Header */}
        <div className="mb-16">
          <motion.p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} >
            Anında Fiyat
          </motion.p>
          <motion.h2
            className="text-5xl md:text-6xl font-black text-white leading-none"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Teklif{" "}
            <span className="italic text-[#E85D04]">Hesapla</span>
          </motion.h2>
        </div>

        {/* Step indicator */}
        <motion.div className="flex items-center gap-0 mb-12"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }} >
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center gap-0">
              <button
                onClick={() => s.n < step && setStep(s.n)}
                className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${step >= s.n ? "text-white" : "text-white/20"}`}
              >
                <span className={`w-7 h-7 rounded-full text-xs flex items-center justify-center font-bold border transition-all duration-300 ${step === s.n ? "bg-[#E85D04] border-[#E85D04] text-white" : step > s.n ? "bg-[#E85D04]/20 border-[#E85D04]/40 text-[#E85D04]" : "bg-transparent border-white/10 text-white/20"}`}>
                  {s.n}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < steps.length - 1 && (
                <div className={`w-12 h-px mx-3 transition-all duration-500 ${step > s.n ? "bg-[#E85D04]/40" : "bg-white/10"}`} />
              )}
            </div>
          ))}
        </motion.div>

        {/* Steps */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.07] rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
        >
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" className="p-8 md:p-10 space-y-8"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-5">Hangi hizmeti istiyorsunuz?</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {services.map((s) => (
                      <button key={s.id} onClick={() => toggle(s.id)}
                        className={`relative px-4 py-3.5 rounded-xl border text-left text-sm font-medium transition-all duration-200 ${sel.includes(s.id) ? "border-[#E85D04]/60 bg-[#E85D04]/10 text-white" : "border-white/8 text-white/50 hover:border-white/20 hover:text-white/80"}`}>
                        {sel.includes(s.id) && (
                          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
                        )}
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => sel.length > 0 && setStep(2)}
                    disabled={sel.length === 0}
                    className={`flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${sel.length > 0 ? "bg-[#E85D04] text-white hover:bg-[#C44D03]" : "bg-white/5 text-white/20 cursor-not-allowed"}`}
                  >
                    Devam <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" className="p-8 md:p-10 space-y-8"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Parça sayısı</p>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map((s) => (
                      <button key={s.id} onClick={() => setSize(s.id)}
                        className={`px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${size === s.id ? "border-[#E85D04]/60 bg-[#E85D04]/10 text-white" : "border-white/8 text-white/50 hover:border-white/20 hover:text-white/80"}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-4">İlçe</p>
                  <div className="flex flex-wrap gap-2">
                    {districts.map((d) => (
                      <button key={d} onClick={() => setDist(d)}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${dist === d ? "border-[#E85D04]/60 bg-[#E85D04]/10 text-white" : "border-white/8 text-white/40 hover:border-white/20 hover:text-white/70"}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Not (isteğe bağlı)</p>
                  <textarea rows={2} placeholder="Örn: 3 kapılı PAX, raf olmadan..." value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white/80 placeholder-white/20 focus:outline-none focus:border-[#E85D04]/40 resize-none text-sm transition-colors" />
                </div>
                <div className="flex justify-between">
                  <button onClick={() => setStep(1)} className="text-white/30 hover:text-white/60 text-sm font-medium transition-colors">
                    ← Geri
                  </button>
                  <button onClick={() => setStep(3)}
                    className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E85D04] hover:bg-[#C44D03] text-white font-semibold text-sm transition-all duration-300">
                    Devam <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" className="p-8 md:p-10 space-y-8"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div className="space-y-4">
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-6">Özet</p>
                  {[
                    { label: "Hizmet", value: sel.map((id) => services.find((s) => s.id === id)?.label).join(", ") },
                    { label: "Parça", value: sizes.find((s) => s.id === size)?.label || "—" },
                    { label: "İlçe", value: dist || "—" },
                    note && { label: "Not", value: note },
                  ].filter(Boolean).map((item, i) => (
                    <div key={i} className="flex gap-4 py-3 border-b border-white/[0.06]">
                      <span className="text-white/30 text-sm w-20 flex-shrink-0">{(item as { label: string }).label}</span>
                      <span className="text-white text-sm font-medium">{(item as { value: string }).value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center gap-4">
                  <button onClick={() => setStep(2)} className="text-white/30 hover:text-white/60 text-sm font-medium transition-colors">
                    ← Düzenle
                  </button>
                  <button onClick={send}
                    className="flex items-center gap-3 px-8 py-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold text-base transition-all duration-300 hover:-translate-y-0.5 transform shadow-xl shadow-green-500/20">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    WhatsApp&apos;a Gönder
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
