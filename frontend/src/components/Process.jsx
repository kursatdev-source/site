import React from "react";
import { processSteps } from "../mock";
import { useReveal } from "../hooks/useReveal";

const Process = () => {
  const { ref, inView } = useReveal();
  return (
    <section id="nasil-calisiyoruz" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-15" style={{ background: "radial-gradient(circle, #2f80ed, transparent 70%)" }} />
      </div>
      <div className="max-w-[1100px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-16">
          <div className="section-eyebrow mb-5">Sürecimiz</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Mağazanız <span className="text-gradient-blue">5 Adımda</span> Hayata Geçiyor
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Şeffaf, öngörülebilir ve sizi yormayan bir süreç. Her adımı sizinle birlikte yürütüyoruz.
          </p>
        </div>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-[27px] sm:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-[#2f80ed]/60 via-white/10 to-transparent sm:-translate-x-1/2" />
          <div className="space-y-8">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className={`relative flex items-start gap-6 sm:gap-0 reveal ${inView ? "in-view" : ""} ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                {/* number node */}
                <div className="flex-shrink-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-10">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg" style={{ background: "linear-gradient(135deg, #2f80ed, #56ccf2)" }}>
                    {step.num}
                  </div>
                </div>
                {/* card */}
                <div className={`glass-card rounded-2xl p-6 sm:w-[45%] ${i % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold text-lg">{step.title}</h3>
                    <span className="text-[11px] font-medium text-[#56ccf2] bg-[#2f80ed]/10 px-3 py-1 rounded-full whitespace-nowrap">{step.day}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
