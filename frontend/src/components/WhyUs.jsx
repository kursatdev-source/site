import React, { useEffect, useState } from "react";
import { Check, Award, Clock, MessageSquare, Globe2 } from "lucide-react";
import { whyUs, counters } from "../mock";
import { useReveal } from "../hooks/useReveal";

const featureIcons = [Award, Globe2, Clock, MessageSquare];

function Counter({ target, suffix, started }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);
  return (
    <span>
      {suffix === "%" ? "%" : ""}{val}{suffix !== "%" ? suffix : ""}
    </span>
  );
}

const WhyUs = () => {
  const { ref, inView } = useReveal();
  const stats = useReveal({ threshold: 0.4 });

  return (
    <section className="py-24 relative">
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">Neden Biz?</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Rakiplerimizden <span className="text-gradient-blue">Farkımız</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Ozon'a yan hizmet olarak bakan firmalar varken biz yalnızca Ozon'a odaklanıyoruz.
            Bu fark, sonuçlarınıza yansıyor.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {whyUs.map((w, i) => {
            const Icon = featureIcons[i];
            return (
              <div
                key={w.title}
                className={`glass-card rounded-2xl p-7 flex gap-5 hover:border-[#2f80ed]/30 transition-all reveal ${inView ? "in-view" : ""}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(47,128,237,0.12)" }}>
                  <Icon className="w-6 h-6 text-[#56ccf2]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1.5">{w.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{w.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* counters */}
        <div
          ref={stats.ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 rounded-3xl p-8"
          style={{ background: "linear-gradient(135deg, rgba(47,128,237,0.1), rgba(86,204,242,0.04))", border: "1px solid rgba(47,128,237,0.18)" }}
        >
          {counters.map((c) => (
            <div key={c.label} className="text-center">
              <div className="text-4xl sm:text-5xl font-extrabold text-gradient-blue">
                <Counter target={c.target} suffix={c.suffix} started={stats.inView} />
              </div>
              <div className="text-white font-semibold mt-2">{c.label}</div>
              <div className="text-slate-400 text-xs mt-1">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
