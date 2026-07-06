"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Mehmet K.",
    role: "Ev Sahibi, Kadıköy",
    comment:
      "Gardırop kurulumu kusursuz oldu. Hiç sallantı yok, kapaklar mükemmel oturuyor. Kesinlikle tavsiye ederim.",
    rating: 5,
    date: "Aralık 2025",
    emoji: "🏠",
  },
  {
    name: "Ayşe T.",
    role: "Ev Sahibi, Beşiktaş",
    comment:
      "Tam söylediği saatte geldi. Bu bile başlı başına bir artı. İş temiz, hızlı ve çok uygun fiyatlı.",
    rating: 5,
    date: "Ocak 2026",
    emoji: "⭐",
  },
  {
    name: "Can Y.",
    role: "İşyeri Sahibi, Şişli",
    comment:
      "Ofis mobilyalarımızın tamamını kurdu. Temiz çalıştı, ardını topladı. Bir daha iş düşerse ilk arayacağım kişi.",
    rating: 5,
    date: "Şubat 2026",
    emoji: "🏢",
  },
  {
    name: "Zeynep A.",
    role: "Kiracı, Üsküdar",
    comment:
      "Çelik kapı montajı için çok araştırdım. Recep abi en uygun fiyatı verdi ve beklediğimden çabuk bitirdi.",
    rating: 5,
    date: "Mart 2026",
    emoji: "🚪",
  },
  {
    name: "Burak D.",
    role: "Ev Sahibi, Ataşehir",
    comment:
      "IKEA mutfak dolabı montajı için çağırdım. Vidaları tek tek sıkıyor, hiçbir şeyi geçiştirmiyor. Kaliteli usta.",
    rating: 5,
    date: "Nisan 2026",
    emoji: "🍳",
  },
  {
    name: "Selin M.",
    role: "Ev Sahibi, Maltepe",
    comment:
      "Gıcırdayan kapı sorunum vardı, saatler içinde halletti. Fiyatı da gayet makul. Teşekkürler Recep abi!",
    rating: 5,
    date: "Mayıs 2026",
    emoji: "🛠️",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-amber-50" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.p
            className="text-orange-600 font-bold uppercase tracking-wider text-sm"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          >
            Müşteri Yorumları
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-black text-stone-900"
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Onlar Söylüyor
          </motion.h2>
          <motion.p
            className="text-slate-600 text-lg"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            500+ memnun müşteri arasından bazı yorumlar
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl p-7 border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.2 }}
            >
              <div className="flex gap-1">
                {Array.from({ length: r.rating }).map((_, si) => (
                  <Star key={si} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed flex-1">
                &ldquo;{r.comment}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-stone-100">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                  {r.emoji}
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-sm">{r.name}</div>
                  <div className="text-xs text-stone-500">{r.role} • {r.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
