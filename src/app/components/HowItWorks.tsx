"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, MessageSquare, CalendarCheck, Wrench, ArrowDown } from "lucide-react";

const steps = [
  {
    icon: Camera,
    step: "01",
    title: "Fotoğraf Gönder",
    desc: "Montaj yapılacak alanın veya kurulacak ürünün fotoğrafını WhatsApp'tan gönderin.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: MessageSquare,
    step: "02",
    title: "Fiyat Öğren",
    desc: "Fotoğrafı inceleyip sürpriz maliyet olmadan, net ve şeffaf fiyatı size iletiyorum.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: CalendarCheck,
    step: "03",
    title: "Randevu Oluştur",
    desc: "Size uygun gün ve saati belirliyoruz. Randevuya tam zamanında geliyorum.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Wrench,
    step: "04",
    title: "Temiz Montaj",
    desc: "İşi milimetrik hassasiyetle tamamlayıp, ardımı temizleyerek teslim ediyorum.",
    color: "from-orange-600 to-red-500",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how" className="py-24 bg-amber-50" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <motion.p
            className="text-orange-600 font-bold uppercase tracking-wider text-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            Süreç
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-black text-stone-900"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Nasıl Çalışıyorum?
          </motion.h2>
          <motion.p
            className="text-slate-600 text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            4 basit adımda profesyonel montaj hizmeti — güvende, şeffaf ve temiz.
          </motion.p>
        </div>

        <div className="flex flex-col items-center gap-0 max-w-lg mx-auto md:max-w-none md:flex-row md:items-start md:gap-4 lg:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex flex-col items-center flex-1 w-full">
                <motion.div
                  className="w-full flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.18 + 0.2, duration: 0.6, ease: "easeOut" }}
                >
                  {/* Step number badge */}
                  <div className="relative mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl shadow-orange-500/20 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-stone-900 text-white text-xs font-black flex items-center justify-center border-2 border-amber-50">
                      {step.step}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-stone-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm max-w-xs">{step.desc}</p>
                </motion.div>

                {/* Arrow down (mobile) / Arrow right (desktop) */}
                {i < steps.length - 1 && (
                  <motion.div
                    className="my-6 md:hidden"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: i * 0.18 + 0.5 }}
                  >
                    <ArrowDown className="w-6 h-6 text-orange-400" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Connector line on desktop */}
        <div className="hidden md:block mt-4 relative">
          <div className="absolute top-[-160px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 opacity-30 rounded-full" />
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
        >
          <a
            href="https://wa.me/905369754437"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl shadow-orange-600/20 hover:shadow-orange-600/40 hover:-translate-y-0.5 transform"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Hemen Başlayın — WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
