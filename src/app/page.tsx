"use client";

import {
  useState, useEffect, useRef, useCallback,
} from "react";
import {
  motion, useInView, useScroll, useTransform, AnimatePresence,
} from "framer-motion";
import {
  Phone, PhoneCall, Hammer, Wrench, Ruler,
  Settings, CheckCircle2, MapPin, ArrowRight, Star,
  Camera, MessageSquare, CalendarCheck, ChevronLeft, ChevronRight,
} from "lucide-react";

import LoadingScreen   from "./components/LoadingScreen";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Portfolio       from "./components/Portfolio";
import QuoteCalculator from "./components/QuoteCalculator";
import ScrollUI        from "./components/ScrollUI";
import Hero            from "./components/Hero";
import FAQ             from "./components/FAQ";

/* ─────── Tokens ─────── */
const EMBER    = "#E85D04";
const INK      = "#0F0D0A";
const NIGHT    = "#0C0A07";
const CREAM    = "#FDFAF5";
const MIST     = "#9B8E82";
const PLAYFAIR = "var(--font-playfair), Georgia, serif";

/* ─────── Micro helpers ─────── */
function FadeUp({
  children, delay = 0, className = "",
}: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function FadeLeft({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, x: -36 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ─────── NAV ─────── */
function Nav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { name: "Ana Sayfa",  id: "home" },
    { name: "Hizmetler", id: "services" },
    { name: "Portföy",   id: "portfolio" },
    { name: "Hakkında",  id: "about" },
    { name: "Teklif Al", id: "quote" },
  ];

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}>
        <div className={`mx-4 md:mx-8 rounded-2xl transition-all duration-500 px-5 md:px-8 py-3 flex items-center justify-between ${
          scrolled
            ? "bg-[#0F0D0A]/90 backdrop-blur-xl border border-white/[0.06] shadow-2xl shadow-black/40"
            : "bg-transparent"
        }`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#E85D04] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
              <Hammer className="w-4 h-4 text-white" />
            </div>
            <span className={`font-black text-lg tracking-tight transition-colors duration-300 ${scrolled ? "text-white" : "text-white"}`}
              style={{ fontFamily: PLAYFAIR }}>
              Recep <span className="text-[#E85D04]">Usta</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`}
                className={`text-sm font-medium transition-colors duration-300 relative group ${
                  active === l.id ? "text-white" : "text-white/50 hover:text-white/90"
                }`}>
                {l.name}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-[#E85D04] transition-all duration-300 ${
                  active === l.id ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+905369754437"
              className="text-sm text-white/50 hover:text-white font-medium transition-colors flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              0536 975 44 37
            </a>
            <a href="https://wa.me/905369754437" target="_blank" rel="noopener noreferrer"
              className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-[#E85D04] text-white text-sm font-semibold transition-all duration-300 hover:bg-[#C44D03] group flex items-center gap-2">
              <span className="absolute inset-0 w-0 bg-white/10 group-hover:w-full transition-all duration-500 rounded-xl" />
              <PhoneCall className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">WhatsApp&apos;tan Yaz</span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 group" onClick={() => setOpen(!open)}>
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-0 opacity-0" : "w-4"}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 bg-[#0C0A07] flex flex-col items-center justify-center gap-10 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            {links.map((l, i) => (
              <motion.a key={l.id} href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="text-4xl font-black text-white/80 hover:text-white transition-colors"
                style={{ fontFamily: PLAYFAIR }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}>
                {l.name}
              </motion.a>
            ))}
            <motion.a href="https://wa.me/905369754437" target="_blank" rel="noopener noreferrer"
              className="mt-4 px-8 py-4 rounded-2xl bg-[#E85D04] text-white font-bold text-lg"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}>
              WhatsApp&apos;tan Yaz
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─────── HERO — extracted to Hero.tsx ─────── */

/* ─────── MARQUEE STRIP ─────── */
function MarqueeStrip() {
  const items = [
    "Kapı Montajı", "Gardırop Kurulumu", "IKEA Montajı",
    "Mutfak Dolabı", "Çelik Kapı", "Özel Marangozluk",
    "Ofis Mobilyası", "Vestiyer", "Menteşe Tamiri",
  ];
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#E85D04] py-4 overflow-hidden border-y-0 relative z-10">
      <div className="flex gap-0 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-6 px-6">
            <span className="text-white font-semibold text-sm tracking-wider uppercase">{item}</span>
            <span className="text-white/40 text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────── SERVICES ─────── */
const serviceData = [
  {
    n: "01",
    icon: Hammer,
    title: "Mutfak & Gardırop Montajı",
    desc: "IKEA, Koçtaş, Bauhaus ve tüm demonte ürünlerin profesyonel ve milimetrik kurulumu. Eksik veya hatalı parçalara pratik çözümler üretilir.",
    tag: "Demonte · Kurulum · Vidalama",
  },
  {
    n: "02",
    icon: MapPin,
    title: "Kapı Tamiri & Montajı",
    desc: "Oda kapıları, çelik kapı montajı, kilit, kol ve menteşe tamiri. Sürten, kapanmayan veya ses yapan kapıların kusursuz ayarı.",
    tag: "Kapı · Kilit · Menteşe",
  },
  {
    n: "03",
    icon: Ruler,
    title: "Özel Ölçü Dolap & Marangozluk",
    desc: "Evinizin ölçüsüne özel vestiyer, yüklük, banyo dolabı ve marangozluk çözümleri. Kullanılmayan alanlar değerlendirilir.",
    tag: "Özel Ölçü · Marangozluk",
  },
  {
    n: "04",
    icon: Settings,
    title: "Ofis Mobilyaları Kurulumu",
    desc: "Çalışma masaları, toplantı masaları, kesonlar ve tüm ofis mobilya sistemleri montajı. Hızlı ve güvenli geçiş.",
    tag: "Ofis · Masa · Keson",
  },
];

function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="bg-[#FDFAF5] py-32">
      <div className="container mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <FadeLeft>
              <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-5">
                Hizmetler
              </p>
            </FadeLeft>
            <FadeLeft delay={0.1}>
              <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tight text-[#0F0D0A]"
                style={{ fontFamily: PLAYFAIR }}>
                Elinin Yettiği,<br />
                <span className="italic text-[#E85D04]">Ustası Olduğu</span><br />
                İşler.
              </h2>
            </FadeLeft>
          </div>
          <FadeUp delay={0.2}>
            <p className="text-[#9B8E82] text-base leading-relaxed max-w-xs">
              20 yılda edinilen usta dokunuşu. Her iş, son vidasına kadar özenle teslim edilir.
            </p>
          </FadeUp>
        </div>

        {/* Service list — editorial numbered */}
        <div className="space-y-0 divide-y divide-[#0F0D0A]/[0.07]">
          {serviceData.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i}
                className="group py-10 grid grid-cols-12 gap-6 md:gap-10 items-start cursor-default"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>

                {/* Number */}
                <div className="col-span-2 md:col-span-1">
                  <span className="text-[#0F0D0A]/15 font-black text-5xl md:text-6xl leading-none transition-colors duration-300 group-hover:text-[#E85D04]/30"
                    style={{ fontFamily: PLAYFAIR }}>
                    {s.n}
                  </span>
                </div>

                {/* Icon */}
                <div className="col-span-10 md:col-span-1 flex items-start pt-2">
                  <div className="w-10 h-10 rounded-xl bg-[#0F0D0A]/[0.04] flex items-center justify-center group-hover:bg-[#E85D04]/10 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#0F0D0A]/40 group-hover:text-[#E85D04] transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="col-span-12 md:col-span-7 space-y-3">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#0F0D0A] leading-snug group-hover:text-[#E85D04] transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-[#9B8E82] leading-relaxed text-base">{s.desc}</p>
                </div>

                {/* Tag + arrow */}
                <div className="col-span-12 md:col-span-3 flex md:flex-col md:items-end justify-between items-center md:pt-1 gap-4">
                  <span className="text-xs text-[#0F0D0A]/30 font-medium tracking-wider">{s.tag}</span>
                  <div className="w-10 h-10 rounded-full border border-[#0F0D0A]/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#E85D04] group-hover:bg-[#E85D04] transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-[#0F0D0A]/30 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────── STATS ─────── */
function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const stats = [
    { value: 20, suffix: "+", label: "Yıllık Deneyim" },
    { value: 500, suffix: "+", label: "Tamamlanan İş" },
    { value: 100, suffix: "%", label: "Müşteri Memnuniyeti" },
    { value: 7, suffix: "/24", label: "İletişim" },
  ];

  function Counter({ to, suffix, active }: { to: number; suffix: string; active: boolean }) {
    const [n, setN] = useState(0);
    useEffect(() => {
      if (!active) return;
      let cur = 0;
      const step = to / 60;
      const id = setInterval(() => {
        cur += step;
        if (cur >= to) { setN(to); clearInterval(id); } else setN(Math.floor(cur));
      }, 20);
      return () => clearInterval(id);
    }, [active, to]);
    return <>{n}{suffix}</>;
  }

  return (
    <section ref={ref} className="py-24 bg-[#0F0D0A]">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/[0.06]">
          {stats.map((s, i) => (
            <motion.div key={i}
              className="px-8 py-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.1 }}>
              <div className="text-5xl md:text-6xl font-black text-white mb-3 leading-none"
                style={{ fontFamily: PLAYFAIR }}>
                <Counter to={s.value} suffix={s.suffix} active={inView} />
              </div>
              <div className="text-xs text-white/30 uppercase tracking-widest font-medium">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────── HOW IT WORKS ─────── */
function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const steps = [
    { icon: Camera,       n: "01", title: "Fotoğraf Gönder",  desc: "Montaj alanının ya da ürünün fotoğrafını WhatsApp'tan gönderin." },
    { icon: MessageSquare, n: "02", title: "Fiyat Öğren",     desc: "Fotoğrafı inceleyip net ve şeffaf fiyatı size iletiyorum." },
    { icon: CalendarCheck, n: "03", title: "Randevu Kur",     desc: "Uygun gün ve saati belirliyoruz. Tam zamanında geliyorum." },
    { icon: Wrench,        n: "04", title: "Temiz Teslim",    desc: "Milimetrik hassasiyetle tamamlayıp arkamı toplayarak teslim ediyorum." },
  ];

  return (
    <section id="how" ref={ref} className="py-32 bg-[#FDFAF5]">
      <div className="container mx-auto px-6 md:px-10">
        <div className="mb-24 max-w-2xl">
          <FadeLeft>
            <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-5">Süreç</p>
          </FadeLeft>
          <FadeLeft delay={0.1}>
            <h2 className="text-5xl md:text-6xl font-black leading-none tracking-tight"
              style={{ fontFamily: PLAYFAIR }}>
              Nasıl <span className="italic text-[#E85D04]">Çalışıyorum?</span>
            </h2>
          </FadeLeft>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0F0D0A]/[0.07]">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i}
                className="bg-[#FDFAF5] p-10 group hover:bg-[#0F0D0A] transition-colors duration-500 cursor-default"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 + 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                <div className="flex flex-col h-full min-h-[240px]">
                  <div className="flex items-start justify-between mb-auto">
                    <span className="text-6xl font-black text-[#0F0D0A]/10 group-hover:text-white/10 transition-colors duration-500 leading-none"
                      style={{ fontFamily: PLAYFAIR }}>
                      {s.n}
                    </span>
                    <div className="w-10 h-10 rounded-xl border border-[#0F0D0A]/10 group-hover:border-[#E85D04]/40 group-hover:bg-[#E85D04]/10 flex items-center justify-center transition-all duration-500">
                      <Icon className="w-5 h-5 text-[#0F0D0A]/40 group-hover:text-[#E85D04] transition-colors duration-500" />
                    </div>
                  </div>
                  <div className="mt-10 space-y-3">
                    <h3 className="text-xl font-bold text-[#0F0D0A] group-hover:text-white transition-colors duration-500">
                      {s.title}
                    </h3>
                    <p className="text-[#9B8E82] text-sm leading-relaxed group-hover:text-white/50 transition-colors duration-500">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA below steps */}
        <FadeUp delay={0.5} className="mt-16 text-center">
          <a href="https://wa.me/905369754437" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-[#E85D04] text-white font-semibold text-base hover:bg-[#C44D03] transition-all duration-300 shadow-xl shadow-[#E85D04]/20 hover:-translate-y-0.5 transform">
            <PhoneCall className="w-5 h-5" />
            Fotoğraf Göndererek Başlayın
          </a>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─────── CRAFTSMAN QUOTE ─────── */
function CraftsmanQuote() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-48 bg-[#0C0A07] overflow-hidden">
      {/* Huge background letter */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[40vw] font-black text-white/[0.015] leading-none"
          style={{ fontFamily: PLAYFAIR }}>
          R
        </span>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          {/* Opening mark */}
          <div className="text-[#E85D04]/40 text-9xl font-black leading-none mb-4 select-none"
            style={{ fontFamily: PLAYFAIR }}>&ldquo;</div>

          <blockquote className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight -mt-8"
            style={{ fontFamily: PLAYFAIR }}>
            Bir işi kendi evime yapıyormuş gibi yaparım.
          </blockquote>

          <motion.div className="mt-12 flex items-center gap-6"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}>
            <div className="h-px flex-1 max-w-[80px] bg-[#E85D04]/40" />
            <div>
              <p className="text-white font-semibold">Recep Usta</p>
              <p className="text-white/30 text-sm">Montaj Ustası · İstanbul</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────── TESTIMONIALS ─────── */
const reviews = [
  { name: "Mehmet K.",   role: "Ev Sahibi, Kadıköy",   text: "Gardırop kurulumu kusursuz oldu. Hiç sallantı yok, kapaklar mükemmel oturuyor. Kesinlikle tavsiye ederim.",  date: "Aralık 2025" },
  { name: "Ayşe T.",    role: "Ev Sahibi, Beşiktaş",   text: "Tam söylediği saatte geldi. Bu bile başlı başına bir artı. İş temiz, hızlı ve çok uygun fiyatlı.",           date: "Ocak 2026"  },
  { name: "Can Y.",     role: "İşyeri Sahibi, Şişli",  text: "Ofis mobilyalarımızın tamamını kurdu. Temiz çalıştı, ardını topladı. Bir daha iş düşerse ilk arayacağım.",   date: "Şubat 2026" },
  { name: "Zeynep A.",  role: "Kiracı, Üsküdar",       text: "Çelik kapı montajı için çok araştırdım. Recep abi en uygun fiyatı verdi ve beklediğimden çabuk bitirdi.",    date: "Mart 2026"  },
  { name: "Burak D.",   role: "Ev Sahibi, Ataşehir",   text: "IKEA mutfak dolabı montajı için çağırdım. Vidaları tek tek sıkıyor, hiçbir şeyi geçiştirmiyor.",            date: "Nisan 2026" },
  { name: "Selin M.",   role: "Ev Sahibi, Maltepe",    text: "Gıcırdayan kapı sorunum vardı, saatler içinde halletti. Fiyatı da gayet makul. Teşekkürler Recep abi!",      date: "Mayıs 2026" },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setIdx((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIdx((i) => (i + 1) % reviews.length);

  const r = reviews[idx];

  return (
    <section ref={ref} className="py-32 bg-[#FDFAF5]">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: label + rating */}
          <div className="lg:col-span-4 space-y-8">
            <FadeLeft>
              <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase">
                Müşteri Yorumları
              </p>
            </FadeLeft>
            <FadeLeft delay={0.1}>
              <h2 className="text-5xl md:text-6xl font-black leading-none"
                style={{ fontFamily: PLAYFAIR }}>
                Onlar<br />
                <span className="italic text-[#E85D04]">Söylüyor.</span>
              </h2>
            </FadeLeft>
            <FadeLeft delay={0.15}>
              <div className="flex items-center gap-2">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-[#9B8E82] text-sm ml-2">500+ memnun müşteri</span>
              </div>
            </FadeLeft>

            {/* Counter */}
            <FadeLeft delay={0.2}>
              <div className="flex items-center gap-4 pt-4">
                <button onClick={prev}
                  className="w-12 h-12 rounded-full border border-[#0F0D0A]/10 flex items-center justify-center hover:border-[#E85D04] hover:bg-[#E85D04]/5 transition-all duration-300 group">
                  <ChevronLeft className="w-5 h-5 text-[#0F0D0A]/40 group-hover:text-[#E85D04] transition-colors" />
                </button>
                <span className="text-sm text-[#9B8E82] font-medium">
                  {String(idx + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
                </span>
                <button onClick={next}
                  className="w-12 h-12 rounded-full border border-[#0F0D0A]/10 flex items-center justify-center hover:border-[#E85D04] hover:bg-[#E85D04]/5 transition-all duration-300 group">
                  <ChevronRight className="w-5 h-5 text-[#0F0D0A]/40 group-hover:text-[#E85D04] transition-colors" />
                </button>
              </div>
            </FadeLeft>
          </div>

          {/* Right: featured review */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={idx}
                className="bg-[#0F0D0A] rounded-3xl p-10 md:p-14 relative overflow-hidden"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>

                {/* Background quote mark */}
                <div className="absolute top-6 right-8 text-white/[0.04] text-[120px] font-black leading-none select-none"
                  style={{ fontFamily: PLAYFAIR }}>&rdquo;</div>

                <div className="flex gap-1 mb-8">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <blockquote className="text-2xl md:text-3xl font-bold text-white leading-snug mb-10"
                  style={{ fontFamily: PLAYFAIR }}>
                  &ldquo;{r.text}&rdquo;
                </blockquote>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#E85D04]/20 border border-[#E85D04]/30 flex items-center justify-center text-[#E85D04] font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{r.name}</p>
                      <p className="text-white/30 text-xs">{r.role}</p>
                    </div>
                  </div>
                  <span className="text-white/20 text-xs">{r.date}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex gap-2 mt-6 justify-end">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${i === idx ? "w-8 bg-[#E85D04]" : "w-4 bg-[#0F0D0A]/15 hover:bg-[#0F0D0A]/30"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────── ABOUT ─────── */
function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const bullets = [
    "Sürpriz maliyet yok — baştan net fiyat",
    "Randevuya tam zamanında geliyorum",
    "Temiz çalışıyorum, arkamı topluyorum",
    "Eksik parçalara yaratıcı çözümler üretiyorum",
  ];

  const tools = ["Hilti", "Bosch", "Makita", "DeWalt", "Stanley", "Fein"];

  return (
    <section id="about" ref={ref} className="bg-[#FDFAF5]">
      {/* Overlap top */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-32 bg-[#0F0D0A]" />

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          {/* Large inset card */}
          <div className="bg-[#FDFAF5] border border-[#0F0D0A]/[0.06] rounded-3xl shadow-2xl shadow-black/5 p-10 md:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

              {/* Left column */}
              <div className="lg:col-span-5 space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-5">Hakkında</p>
                  <h2 className="text-5xl md:text-6xl font-black leading-none tracking-tight"
                    style={{ fontFamily: PLAYFAIR }}>
                    Talaş Kokusuyla<br />
                    Geçen{" "}
                    <span className="italic text-[#E85D04]">20 Yıl.</span>
                  </h2>
                </motion.div>

                {/* Stat badges */}
                <motion.div className="flex flex-wrap gap-3"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 }}>
                  {[
                    { n: "20+", l: "Yıl Deneyim" },
                    { n: "500+", l: "Proje" },
                    { n: "100%", l: "Memnuniyet" },
                  ].map((b) => (
                    <div key={b.n} className="px-5 py-3 rounded-xl border border-[#0F0D0A]/[0.08] bg-[#0F0D0A]/[0.03]">
                      <span className="block text-2xl font-black text-[#0F0D0A]"
                        style={{ fontFamily: PLAYFAIR }}>{b.n}</span>
                      <span className="text-xs text-[#9B8E82] font-medium">{b.l}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Right column */}
              <div className="lg:col-span-7 space-y-10">
                <motion.div className="space-y-5 text-[#9B8E82] text-lg leading-relaxed"
                  initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}>
                  <p>
                    Merhaba, ben Recep. 20 yılı aşkın süredir ahşap, mobilya ve kapı montajı sektöründe ter döküyorum. Benim için bir dolabı kurmak sadece vidaları sıkmaktan ibaret değil.
                  </p>
                  <p>
                    Sallanan, gıcırdayan veya kapakları tam oturtulmamış hiçbir işi teslim etmem.{" "}
                    <span className="text-[#0F0D0A] font-semibold">
                      &ldquo;Kendi evime nasıl yapıyorsam, müşterimin evine de öyle yaparım.&rdquo;
                    </span>
                  </p>
                </motion.div>

                {/* Bullets */}
                <motion.ul className="space-y-3"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.35 }}>
                  {bullets.map((b, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#0F0D0A] font-medium">
                      <CheckCircle2 className="w-5 h-5 text-[#E85D04] flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </motion.ul>

                {/* Tools */}
                <motion.div
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.45 }}>
                  <p className="text-xs text-[#9B8E82] uppercase tracking-widest font-semibold mb-4">
                    Profesyonel Ekipman
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tools.map((t) => (
                      <span key={t} className="px-4 py-2 rounded-lg border border-[#0F0D0A]/[0.08] text-sm font-medium text-[#0F0D0A]/60 hover:border-[#E85D04]/30 hover:text-[#E85D04] transition-all duration-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ─────── SERVICE AREA ─────── */
function ServiceArea() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const areas = [
    { name: "Avrupa Yakası", districts: "Şişli, Beşiktaş, Sarıyer, Bakırköy, Beyoğlu, Kağıthane..." },
    { name: "Anadolu Yakası", districts: "Kadıköy, Üsküdar, Ataşehir, Maltepe, Pendik, Kartal..." },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0F0D0A] relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#E85D04]/10 via-transparent to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeUp>
            <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-5">Hizmet Bölgesi</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="text-5xl md:text-6xl font-black text-white leading-none mb-8"
              style={{ fontFamily: PLAYFAIR }}>
              İstanbul&apos;un<br />
              <span className="italic text-[#E85D04]">Her Köşesine.</span>
            </h2>
            <p className="text-[#9B8E82] text-lg leading-relaxed max-w-2xl mx-auto">
              Konum neresi olursa olsun, anlaştığımız saatte kapınızdayım. Ekstra yol ücreti veya sürpriz masraf olmadan, doğrudan usta elinden hizmet alın.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {areas.map((area, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 + 0.3 }}
              className="bg-[#1A1612] border border-white/[0.05] p-10 rounded-3xl hover:border-[#E85D04]/30 transition-colors duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0F0D0A] border border-white/[0.05] flex items-center justify-center mb-8 group-hover:bg-[#E85D04]/10 transition-colors duration-500">
                <MapPin className="w-6 h-6 text-[#E85D04]" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: PLAYFAIR }}>{area.name}</h3>
              <p className="text-[#9B8E82] leading-relaxed">{area.districts}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────── FOOTER ─────── */
function Footer() {
  return (
    <footer id="contact" className="bg-[#0C0A07] border-t border-white/[0.05]">
      {/* Main CTA */}
      <div className="container mx-auto px-6 md:px-10 pt-32 pb-20">
        <div className="max-w-4xl">
          <FadeLeft>
            <p className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-6">İletişim</p>
          </FadeLeft>
          <FadeLeft delay={0.1}>
            <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8"
              style={{ fontFamily: PLAYFAIR }}>
              Bir Mesaj<br />
              <span className="italic text-[#E85D04]">Yeter.</span>
            </h2>
          </FadeLeft>
          <FadeUp delay={0.2}>
            <p className="text-[#9B8E82] text-xl leading-relaxed max-w-xl mb-14">
              Montaj alanının fotoğrafını WhatsApp&apos;tan gönderin. Sürpriz maliyet olmadan, net fiyat alın.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/905369754437" target="_blank" rel="noopener noreferrer"
                className="group relative overflow-hidden flex items-center gap-4 px-10 py-5 rounded-2xl bg-green-500 hover:bg-green-600 text-white font-bold text-lg transition-all duration-300 shadow-2xl shadow-green-500/20 hover:shadow-green-500/30 hover:-translate-y-0.5 transform">
                <span className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <svg className="w-7 h-7 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="relative z-10">WhatsApp&apos;tan Yaz</span>
              </a>
              <a href="tel:+905369754437"
                className="flex items-center gap-3 px-10 py-5 rounded-2xl border border-white/[0.08] text-white/60 hover:text-white hover:border-white/20 text-lg font-medium transition-all duration-300">
                <Phone className="w-6 h-6" />
                0536 975 44 37
              </a>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Footer nav */}
      <div className="border-t border-white/[0.05]">
        <div className="container mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E85D04] flex items-center justify-center">
              <Hammer className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg text-white tracking-tight" style={{ fontFamily: PLAYFAIR }}>
              Recep <span className="text-[#E85D04]">Usta</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-white/25 uppercase tracking-widest font-semibold">
            {["Kapı Montajı", "Dolap Kurulumu", "Marangozluk", "İstanbul"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <p className="text-white/20 text-xs">
            © 2026 Recep Usta Montaj Hizmetleri
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────── PAGE ─────────────── */
export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!loaded) return;
    const sections = ["home","services","how","portfolio","about","quote","contact"];
    const handle = () => {
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [loaded]);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <div className="min-h-screen overflow-x-hidden grain">
          <ScrollUI />
          <FloatingWhatsApp />
          <Nav active={active} />

          <main>
            <Hero />
            <MarqueeStrip />
            <Services />
            <Stats />
            <HowItWorks />
            <CraftsmanQuote />
            <Portfolio />
            <Testimonials />
            <FAQ />
            <About />
            <ServiceArea />
            <QuoteCalculator />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}
