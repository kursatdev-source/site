import React from "react";
import { Globe, MessageCircle } from "lucide-react";
import { navLinks, WHATSAPP_URL } from "../mock";

export const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    aria-label="WhatsApp"
  >
    <MessageCircle className="w-7 h-7 text-white" fill="white" />
  </a>
);

const Footer = () => (
  <footer className="border-t border-white/[0.06] py-12">
    <div className="max-w-[1240px] mx-auto px-5">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2f80ed, #56ccf2)" }}>
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-white font-bold">Ozon Danışmanlık</div>
            <div className="text-slate-400 text-[11px]">Rusya Pazarı Uzmanı</div>
          </div>
        </a>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-slate-400 hover:text-white text-sm transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/[0.06] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Ozon Danışmanlık. Tüm hakları saklıdır.</p>
        <p className="text-slate-500 text-sm">info@ozondanismanlik.com • +90 531 358 01 01</p>
      </div>
    </div>
  </footer>
);

export default Footer;
