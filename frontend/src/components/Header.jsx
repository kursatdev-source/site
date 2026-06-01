import React, { useState, useEffect } from "react";
import { Globe, Phone, Menu, X } from "lucide-react";
import { navLinks } from "../mock";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a1020]/90 backdrop-blur-md border-b border-white/[0.06] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2f80ed, #56ccf2)" }}>
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-white font-bold text-lg">Ozon Danışmanlık</div>
            <div className="text-slate-400 text-[11px] tracking-wide">Rusya Pazarı Uzmanı</div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-slate-300 hover:text-white text-[15px] font-medium transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2f80ed] transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#iletisim"
            className="hidden sm:inline-flex btn-orange items-center gap-2 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            Ücretsiz Görüşme
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2"
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden mt-3 mx-5 glass-card rounded-2xl p-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-slate-200 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#iletisim"
            onClick={() => setOpen(false)}
            className="btn-orange text-white font-semibold px-4 py-3 rounded-xl text-center mt-2"
          >
            Ücretsiz Görüşme Al
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
