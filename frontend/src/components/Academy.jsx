import React from "react";
import { ArrowRight, Clock } from "lucide-react";
import { academy } from "../mock";
import { useReveal } from "../hooks/useReveal";

const Academy = () => {
  const { ref, inView } = useReveal();
  return (
    <section id="egitim" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[140px] opacity-15" style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)" }} />
      </div>
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">Ozon Akademi</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Kendi Başınıza Yönetin veya <span className="text-gradient-blue">Bırakın Bize</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Ozon'u öğrenmek isteyenler için pratik, uygulamalı eğitim programları.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {academy.map((a, i) => {
            const Icon = a.icon;
            return (
              <div
                key={a.title}
                className={`glass-card rounded-2xl p-6 group hover:-translate-y-1.5 transition-all duration-300 reveal ${inView ? "in-view" : ""}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${a.color}1f` }}>
                    <Icon className="w-6 h-6" style={{ color: a.color }} />
                  </div>
                  <span className="text-[10px] font-semibold px-3 py-1 rounded-full" style={{ color: a.color, background: `${a.color}14` }}>
                    {a.level}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{a.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{a.desc}</p>
                <div className="flex items-center gap-3 text-xs text-slate-400 border-t border-white/[0.06] pt-4">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{a.meta[0]}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-600" />
                  <span>{a.meta[1]}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="#iletisim" className="inline-flex items-center gap-2 text-[#56ccf2] hover:text-white font-semibold transition-colors">
            Eğitim Hakkında Bilgi Al <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Academy;
