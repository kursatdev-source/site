import React, { useState } from "react";
import { Check } from "lucide-react";
import { packages } from "../mock";
import { useReveal } from "../hooks/useReveal";

const tabs = Object.keys(packages);

const Packages = () => {
  const [active, setActive] = useState(tabs[0]);
  const pkg = packages[active];
  const { ref, inView } = useReveal();

  return (
    <section id="paketler" className="py-24 relative">
      <div className="max-w-[1240px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-12">
          <div className="section-eyebrow mb-5">Hizmet Paketleri</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            İhtiyacınıza <span className="text-gradient-blue">Uygun Paket</span> Seçin
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Fiyat yerine değere odaklanıyoruz. Hangi paketin size uygun olduğunu birlikte belirleyelim.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-card rounded-2xl p-1.5 inline-flex">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-7 py-3 rounded-xl font-semibold text-sm transition-all ${
                  active === t ? "text-white" : "text-slate-400 hover:text-white"
                }`}
                style={active === t ? { background: "linear-gradient(180deg,#3b82f6,#2f80ed)" } : {}}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div key={active} className="grid lg:grid-cols-2 gap-8 items-start reveal in-view">
          {/* Left card */}
          <div className="glass-card rounded-2xl p-8">
            <span className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full mb-5" style={{ color: "#34d399", background: "rgba(52,211,153,0.12)" }}>
              {pkg.badge}
            </span>
            <h3 className="text-white font-bold text-2xl mb-3">{pkg.title}</h3>
            <p className="text-slate-400 leading-relaxed mb-7">{pkg.desc}</p>
            <div className="space-y-3 mb-7">
              {pkg.features.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </span>
                  <span className="text-slate-200 text-[15px]">{f}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm italic mb-6 border-t border-white/[0.06] pt-5">{pkg.note}</p>
            <a href="#iletisim" className="inline-flex items-center justify-center text-white font-semibold px-7 py-3.5 rounded-xl transition-all w-full sm:w-auto" style={{ background: "linear-gradient(180deg,#3b82f6,#2f80ed)" }}>
              {pkg.cta}
            </a>
          </div>

          {/* Right extras */}
          <div className="space-y-4">
            {pkg.extras.map((e) => (
              <div key={e.t} className="glass-card rounded-2xl p-6 hover:border-[#2f80ed]/30 transition-all">
                <h4 className="text-white font-semibold mb-1.5">{e.t}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{e.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-14 glass-card rounded-2xl p-8">
          <p className="text-slate-300 text-lg mb-5">Hangi paketin size uygun olduğundan emin değil misiniz?</p>
          <a href="#iletisim" className="btn-orange inline-flex items-center gap-2 text-white font-semibold px-7 py-4 rounded-xl transition-all">
            Ücretsiz Danışmanlık Al — Size Uygun Paketi Birlikte Seçelim
          </a>
        </div>
      </div>
    </section>
  );
};

export default Packages;
