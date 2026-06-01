import React from "react";
import { ArrowRight } from "lucide-react";
import { services } from "../mock";
import { useReveal } from "../hooks/useReveal";

const Services = () => {
  const { ref, inView } = useReveal();
  return (
    <section id="hizmetler" className="py-24 relative">
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">Hizmetlerimiz</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Ozon Ekosisteminin <span className="text-gradient-blue">Her Adımında</span> Yanınızdayız
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Mağaza açılışından büyüme hedeflerine kadar uçtan uca Ozon danışmanlığı.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`glass-card rounded-2xl p-7 group hover:-translate-y-1.5 transition-all duration-300 reveal ${inView ? "in-view" : ""}`}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ background: `${s.color}1f` }}
                >
                  <Icon className="w-7 h-7" style={{ color: s.color }} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-[11px] font-medium px-3 py-1 rounded-md" style={{ color: s.color, background: `${s.color}14` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="#iletisim" className="inline-flex items-center gap-2 text-[#56ccf2] hover:text-white font-semibold transition-colors">
            Hangi Hizmet Size Uygun? Birlikte Belirleyelim
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
