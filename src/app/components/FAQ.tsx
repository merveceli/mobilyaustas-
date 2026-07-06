"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

/* ─── Tokens ─── */
const PLAYFAIR = "var(--font-playfair), Georgia, serif";

const faqs = [
  {
    question: "Malzemeyi biz mi alıyoruz?",
    answer: "İhtiyacınıza göre değişir. IKEA, Koçtaş, Bauhaus gibi yapı marketlerden aldığınız demonte ürünlerin kurulumunu yapabildiğimiz gibi; özel ölçü dolap, raf veya panel işlerinizde malzeme teminini de (MDF, Suntalam vb.) sağlayabiliyoruz.",
  },
  {
    question: "Montaj ne kadar sürer?",
    answer: "Standart bir gardırop kurulumu ortalama 1.5 - 2 saat sürmektedir. Komple mutfak montajları 1 ile 2 gün arasında değişebilir. İşin detayını WhatsApp üzerinden paylaştığınızda size net bir süre veriyoruz.",
  },
  {
    question: "Yaptığınız işin garantisi var mı?",
    answer: "Evet. Tüm montaj ve tamirat işlerimizde işçilik garantisi sunuyoruz. İlerleyen dönemde kapak düşmesi, menteşe gevşemesi gibi kullanıcı hatası dışındaki tüm durumlarda ücretsiz destek sağlıyoruz.",
  },
  {
    question: "Fiyatlandırmayı nasıl yapıyorsunuz?",
    answer: "Aracı platformlar (Armut vb.) kullanmadığımız için ekstra komisyon ödemezsiniz. Fiyatlarımız işin büyüklüğüne, montajı yapılacak ürünün parça sayısına ve konumunuza göre şeffaf bir şekilde hesaplanır.",
  },
  {
    question: "Şehir dışına veya İstanbul'un her yerine hizmet veriyor musunuz?",
    answer: "Şu an için ağırlıklı olarak İstanbul Avrupa ve Anadolu yakasındaki birçok ilçeye hizmet veriyoruz. Kapsamlı (komple ev veya ofis) montaj projeleri için çevre illere de değerlendirme yapabiliyoruz.",
  }
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="py-32 bg-[#FDFAF5]">
      <div className="container mx-auto px-6 md:px-10 max-w-4xl">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#E85D04] text-xs font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Aklınızdaki Sorular
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-[#0F0D0A]"
            style={{ fontFamily: PLAYFAIR }}
          >
            Sıkça Sorulan <span className="italic text-[#E85D04]">Sorular</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="border-b border-[#0F0D0A]/10 last:border-0"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="text-lg md:text-xl font-semibold text-[#0F0D0A] group-hover:text-[#E85D04] transition-colors duration-300">
                    {faq.question}
                  </span>
                  <div
                    className={`ml-4 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen
                        ? "border-[#E85D04] bg-[#E85D04] text-white"
                        : "border-[#0F0D0A]/20 text-[#0F0D0A]/50 group-hover:border-[#E85D04] group-hover:text-[#E85D04]"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-400 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-[#9B8E82] text-base leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
