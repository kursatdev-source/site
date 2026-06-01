import React from "react";
import { Phone, Play, TrendingUp, Users } from "lucide-react";
import { heroStats, analyticsCards } from "../mock";

const bars = [55, 70, 48, 90, 62, 78, 100, 84, 72, 95];

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24">
      {/* background glows */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] opacity-30" style={{ background: "radial-gradient(circle, #2f80ed, transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-20" style={{ background: "radial-gradient(circle, #f97316, transparent 70%)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "40px 40px", opacity: 0.4 }} />
      </div>

      <div className="max-w-[1240px] mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <div className="section-eyebrow mb-6">
            <span className="w-2 h-2 rounded-full bg-[#2f80ed] animate-pulse" />
            Türkiye'nin #1 Ozon Uzmanı
          </div>
          <h1 className="text-white font-extrabold leading-[1.08] text-[42px] sm:text-[56px] tracking-tight">
            Ozon'da <span className="text-gradient-blue">Rusya Pazarına</span> Güvenle Açılın
          </h1>
          <p className="text-slate-400 text-lg mt-6 max-w-xl leading-relaxed">
            7 yılı aşkın e-ihracat deneyimimiz ve derinlemesine Ozon uzmanlığımızla mağazanızı
            kuruyor, büyütüyor ve karlı hale getiriyoruz. Rusça bilmenize gerek yok.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#iletisim" className="btn-orange inline-flex items-center gap-2 text-white font-semibold px-7 py-4 rounded-xl transition-all">
              <Phone className="w-5 h-5" />
              Ücretsiz Strateji Görüşmesi Al
            </a>
            <a href="#hizmetler" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-4 rounded-xl border border-white/15 hover:bg-white/5 transition-all">
              <Play className="w-5 h-5" />
              Hizmetleri İncele
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-orange-500">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - analytics dashboard mock */}
        <div className="relative">
          <div className="glass-card rounded-2xl p-6 relative z-10">
            <div className="flex items-center justify-between mb-5">
              <div className="text-white font-semibold">Ozon Mağaza Analitik</div>
              <span className="text-emerald-400 text-xs font-medium bg-emerald-400/10 px-3 py-1 rounded-full">Aktif</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {analyticsCards.map((c) => (
                <div key={c.label} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                  <div className="text-slate-400 text-xs">{c.label}</div>
                  <div className="text-white text-xl font-bold mt-1">{c.value}</div>
                  <div className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {c.change}
                  </div>
                </div>
              ))}
            </div>
            {/* bar chart */}
            <div className="flex items-end gap-2 h-28 mt-5">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md origin-bottom"
                  style={{
                    height: `${h}%`,
                    background: i % 4 === 3 ? "linear-gradient(180deg,#fb8c3c,#f97316)" : "linear-gradient(180deg,#56ccf2,#2f80ed)",
                    animation: `growBar 0.8s ease ${i * 0.06}s both`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* floating badges */}
          <div className="float-anim absolute -top-5 -right-3 glass-card rounded-xl px-4 py-3 z-20" style={{ background: "rgba(34,197,94,0.12)", borderColor: "rgba(34,197,94,0.3)" }}>
            <div className="text-emerald-400 font-bold">+₽142K</div>
            <div className="text-slate-300 text-[11px]">Bu Ay Kazanç</div>
          </div>
          <div className="float-anim absolute -bottom-5 -left-3 glass-card rounded-xl px-4 py-3 z-20 flex items-center gap-2" style={{ animationDelay: "1.2s" }}>
            <Users className="w-5 h-5 text-[#2f80ed]" />
            <div>
              <div className="text-white font-bold text-sm">2.841</div>
              <div className="text-slate-400 text-[11px]">Aktif Alıcı</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
