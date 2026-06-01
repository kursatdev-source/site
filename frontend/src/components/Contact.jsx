import React, { useState } from "react";
import { Phone, Mail, Clock, CheckCircle2, Send } from "lucide-react";
import { contactInfo, sectors } from "../mock";
import { useReveal } from "../hooks/useReveal";

const icons = [Phone, Mail, Clock];

const Contact = () => {
  const { ref, inView } = useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", sector: "", note: "" });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[150px] opacity-20" style={{ background: "radial-gradient(circle, #2f80ed, transparent 70%)" }} />
      </div>
      <div className="max-w-[1100px] mx-auto px-5" ref={ref}>
        <div className="text-center mb-14">
          <div className="section-eyebrow mb-5">İletişim</div>
          <h2 className="text-white font-extrabold text-[34px] sm:text-[44px] tracking-tight">
            Ücretsiz <span className="text-gradient-blue">Strateji Görüşmesi</span> Alın
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left info */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              Formu doldurun, 24 saat içinde sizi arayalım. Ozon'da ne satacağınızı, hangi kategoride
              potansiyeliniz olduğunu ve nasıl başlayacağınızı birlikte değerlendirelim.
            </p>
            <div className="space-y-4">
              {contactInfo.map((c, i) => {
                const Icon = icons[i];
                return (
                  <div key={c.label} className="glass-card rounded-xl p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(47,128,237,0.12)" }}>
                      <Icon className="w-5 h-5 text-[#56ccf2]" />
                    </div>
                    <div>
                      <div className="text-slate-400 text-xs">{c.label}</div>
                      <div className="text-white font-semibold">{c.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-slate-500 text-sm">
              İlk görüşme tamamen ücretsizdir ve herhangi bir satın alma yükümlülüğü doğurmaz.
            </p>
          </div>

          {/* Right form */}
          <div className="glass-card rounded-2xl p-7">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-5" />
                <h3 className="text-white font-bold text-2xl mb-2">Talebiniz Alındı!</h3>
                <p className="text-slate-400">En kısa sürede — genellikle 2 saat içinde — sizi arayacağız.</p>
              </div>
            ) : (
              <>
                <h3 className="text-white font-bold text-xl mb-1">Ücretsiz Görüşme Talep Edin</h3>
                <p className="text-slate-400 text-sm mb-6">Formu doldurun, biz sizi arayalım.</p>
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="text-slate-300 text-sm block mb-1.5">Ad Soyad</label>
                    <input name="name" value={form.name} onChange={handle} required className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#2f80ed] transition-colors" placeholder="Adınız" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 text-sm block mb-1.5">Telefon / WhatsApp</label>
                      <input name="phone" value={form.phone} onChange={handle} required className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#2f80ed] transition-colors" placeholder="+90..." />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm block mb-1.5">E-posta Adresi</label>
                      <input name="email" type="email" value={form.email} onChange={handle} className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#2f80ed] transition-colors" placeholder="ornek@mail.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm block mb-1.5">Sektör / Ürün Grubunuz</label>
                    <select name="sector" value={form.sector} onChange={handle} className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2f80ed] transition-colors">
                      <option value="" className="bg-[#0d1426]">Seçiniz...</option>
                      {sectors.map((s) => (
                        <option key={s} value={s} className="bg-[#0d1426]">{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm block mb-1.5">Kısa Not (İsteğe Bağlı)</label>
                    <textarea name="note" value={form.note} onChange={handle} rows={3} className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#2f80ed] transition-colors resize-none" placeholder="Bize kısaca bahsedin..." />
                  </div>
                  <button type="submit" className="btn-orange w-full inline-flex items-center justify-center gap-2 text-white font-semibold px-7 py-4 rounded-xl transition-all">
                    <Send className="w-4 h-4" /> Ücretsiz Görüşme Talep Et
                  </button>
                  <p className="text-slate-500 text-xs text-center">
                    Bilgileriniz yalnızca sizinle iletişim amacıyla kullanılır. KVKK kapsamında korunmaktadır.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
