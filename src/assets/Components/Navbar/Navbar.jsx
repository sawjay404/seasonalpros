import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck, Phone, ArrowUpRight, ArrowRight } from "lucide-react";

export default function Navbar({ setIsFormOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
          scrolled 
            ? "bg-white border-b border-slate-100 py-4 shadow-md" 
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center">
          
          {/* LOGO */}
          <a href="/" className="flex items-center space-x-3 group">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
              <ShieldCheck className="text-white" size={26} />
            </div>
            <span className={`text-2xl font-[1000] tracking-tighter uppercase drop-shadow-md ${
              scrolled ? "text-slate-900" : "text-white"
            }`}>
              SEASONAL<span className="text-green-500">PROS</span>
            </span>
          </a>

          {/* CENTER LINKS (DESKTOP ONLY) */}
          <div className={`hidden lg:flex items-center p-2 rounded-2xl border transition-all duration-300 ${
            scrolled 
              ? "bg-slate-50 border-slate-200" 
              : "bg-slate-900 border-slate-800 shadow-2xl backdrop-blur-md"
          }`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-8 py-3.5 text-base font-[900] uppercase tracking-wider rounded-xl transition-all ${
                  scrolled 
                    ? "text-slate-600 hover:text-blue-600 hover:bg-white" 
                    : "text-white hover:text-green-400 hover:bg-white/10"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* RIGHT ACTION AREA */}
          <div className="flex items-center gap-4">
            <a 
              href="tel:5550123456" 
              className={`hidden xl:flex flex-col items-end leading-none ${
                scrolled ? "text-slate-900" : "text-white drop-shadow-md"
              }`}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-1">Direct Line</span>
              <span className="text-lg font-black">(555) 012-3456</span>
            </a>

            <button
              onClick={() => setIsFormOpen(true)}
              className="hidden md:flex group items-center gap-2 px-8 py-4 bg-slate-900 text-white text-xs font-[1000] uppercase tracking-widest rounded-xl hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-black/20"
            >
              Get Quote
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-3 rounded-2xl transition-all ${
                scrolled ? "bg-slate-100 text-slate-900" : "bg-white/10 backdrop-blur-md text-white border border-white/20"
              }`}
            >
              <Menu size={32} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY - FIXED TRANSITION */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            /* Changed to Tween with EaseOut for that smooth "glide" */
            transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
            className="fixed inset-y-0 right-0 z-[200] w-full bg-white flex flex-col"
          >
            {/* MOBILE HEADER */}
            <div className="p-6 flex justify-between items-center border-b border-slate-100">
              <span className="font-black tracking-tighter text-slate-900 text-2xl uppercase">Menu</span>
              <button 
                onClick={() => setMobileOpen(false)} 
                className="p-4 bg-slate-900 text-white rounded-2xl active:scale-95 transition-transform"
              >
                <X size={32} />
              </button>
            </div>
            
            {/* MOBILE LINKS */}
            <nav className="flex-1 px-4 py-8 overflow-y-auto">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (i * 0.05) }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex justify-between items-center px-6 py-8 text-4xl font-[1000] uppercase tracking-tighter text-slate-900 border-b border-slate-50 group active:bg-slate-50 rounded-2xl transition-all"
                >
                  {link.name}
                  <ArrowRight size={32} className="text-blue-600" />
                </motion.a>
              ))}
              
              <motion.a 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                href="tel:5550123456"
                className="flex items-center gap-4 px-6 py-8 text-slate-500 font-bold"
              >
                <Phone size={20} className="text-blue-600" />
                (555) 012-3456
              </motion.a>
            </nav>

            {/* FIXED BOTTOM ACTION */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={() => { setMobileOpen(false); setIsFormOpen(true); }}
                className="w-full py-8 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xl shadow-2xl shadow-blue-500/40 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Get A Free Quote <ArrowUpRight size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}