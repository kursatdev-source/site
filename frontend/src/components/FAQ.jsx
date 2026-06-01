import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "../mock";
import { useReveal } from "../hooks/useReveal";

const FAQ = () => {
  const [open, setOpen] = useState(0);
  const { ref, inView } = useReveal();
  return (
    <section id="sss" className="py-24 relative">
      <div className="max-w-[860px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">Sık Sorulan Sorular</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Aklınızdaki <span className="text-gradient-blue">Soruların</span> Yanıtları
          </h2>
          <p className="text-slate-400 mt-4">Cevabını bulamadığınız soruları bize sorun — ücretsiz yanıtlıyoruz.</p>
        </div>

        <div className={`space-y-3 ${inView ? "in-view" : ""}`}>
          {faqs.map((f, i) => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
              >
                <span className="text-white font-semibold text-[15px] sm:text-base">{f.q}</span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors" style={{ background: open === i ? "rgba(47,128,237,0.2)" : "rgba(255,255,255,0.05)" }}>
                  {open === i ? <Minus className="w-4 h-4 text-[#56ccf2]" /> : <Plus className="w-4 h-4 text-slate-300" />}
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="text-slate-400 text-sm leading-relaxed px-5 sm:px-6 pb-6">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#iletisim" className="btn-orange inline-flex items-center gap-2 text-white font-semibold px-7 py-4 rounded-xl transition-all">
            Sorunuzu Bize Sorun
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
