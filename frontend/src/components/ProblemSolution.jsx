import React from "react";
import { AlertTriangle, Check } from "lucide-react";
import { problems, solutions } from "../mock";
import { useReveal } from "../hooks/useReveal";

const ProblemSolution = () => {
  const { ref, inView } = useReveal();
  return (
    <section className="py-24 relative">
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5" style={{ color: "#fb923c", background: "rgba(249,115,22,0.1)", borderColor: "rgba(249,115,22,0.25)" }}>
            Sorunlarınızı Biliyoruz
          </div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Ozon'da Yalnız Başlamak Neden <span className="text-orange-500">Zor?</span>
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 ${inView ? "in-view" : ""}`}>
          {problems.map((p, i) => (
            <div
              key={p.title}
              className={`glass-card rounded-2xl p-6 hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-300 reveal ${inView ? "in-view" : ""}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(249,115,22,0.12)" }}>
                <AlertTriangle className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Solution */}
        <div className="rounded-3xl p-8 sm:p-12 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(47,128,237,0.12), rgba(86,204,242,0.06))", border: "1px solid rgba(47,128,237,0.2)" }}>
          <div className="section-eyebrow mb-5">Çözümümüz</div>
          <h3 className="text-white font-bold text-2xl sm:text-3xl mb-3">Tüm bu sorunları bizim için bırakın</h3>
          <p className="text-slate-300 max-w-2xl mb-8">
            7 yılı aşkın deneyimimiz ve Rusya pazar uzmanlığımızla, sizi hatadan koruyarak hızlı
            ve karlı bir başlangıç yapmanızı sağlıyoruz.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-9">
            {solutions.map((s) => (
              <div key={s} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                </span>
                <span className="text-slate-200">{s}</span>
              </div>
            ))}
          </div>
          <a href="#iletisim" className="btn-orange inline-flex items-center gap-2 text-white font-semibold px-7 py-4 rounded-xl transition-all">
            Ücretsiz Ön Değerlendirme Al
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
