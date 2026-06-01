import React from "react";
import { Quote } from "lucide-react";
import { testimonials } from "../mock";
import { useReveal } from "../hooks/useReveal";

const Testimonials = () => {
  const { ref, inView } = useReveal();
  return (
    <section id="referanslar" className="py-24 relative">
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">Müşteri Hikayeleri</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Gerçek Müşteriler, <span className="text-gradient-blue">Gerçek Sonuçlar</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Türkiye'nin farklı sektörlerinden 500+ firmanın Ozon yolculuğu bu kararla başladı.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card rounded-2xl p-7 flex flex-col hover:-translate-y-1.5 transition-all duration-300 reveal ${inView ? "in-view" : ""}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <Quote className="w-9 h-9 text-[#2f80ed]/40 mb-4" />
              <p className="text-slate-200 leading-relaxed flex-1">{t.text}</p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/[0.06]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "linear-gradient(135deg, #2f80ed, #56ccf2)" }}>
                  {t.initials}
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-slate-400 text-xs">{t.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-emerald-400 font-bold">{t.metric}</div>
                  <div className="text-slate-500 text-[10px]">{t.metricLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
