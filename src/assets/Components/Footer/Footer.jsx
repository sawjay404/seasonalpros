import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter, ArrowUpRight, Leaf, Snowflake, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ["Snow Plowing", "Lawn Mowing", "Property Cleanups", "Commercial"],
    Company: ["About Us", "Our Team", "Service Area", "Careers"],
    Legal: ["Privacy Policy", "Terms of Service", "Licensing"]
  };

  return (
    <footer className="relative bg-[#0f172a] pt-24 pb-12 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- UPPER FOOTER: BRAND & CTA --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Logo & Pitch */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20.">
                <Leaf size={20} className="text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">
                Seasonal <span className="text-blue-500 not-italic">Pros.</span>
              </span>
            </div>
            <h2 className="text-4xl font-black tracking-tighter leading-none mb-8 uppercase italic">
              Ready to <span className="text-blue-500">Protect</span> <br/> 
              Your Investment?
            </h2>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">{title}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-slate-400 font-bold text-sm hover:text-blue-400 transition-colors flex items-center group">
                        {link}
                        <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* --- MIDDLE FOOTER: TRUST BANNER (CLEAN VERSION) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-white/5 rounded-[3rem] border border-white/5 mb-20">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Snowflake size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Immediate Response</p>
              <p className="text-lg font-black tabular-nums">(555) 012-3456</p>
            </div>
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <div className="text-right hidden md:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Certification</p>
              <p className="text-lg font-black text-white uppercase italic">Fully Licensed & Insured</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
              <ShieldCheck size={24} />
            </div>
          </div>
        </div>

        {/* --- LOWER FOOTER: COPYRIGHT --- */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
            © {currentYear} Seasonal Pros Maintenance. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>

      {/* Background Decorative Text */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none opacity-[0.02] overflow-hidden whitespace-nowrap translate-y-1/4">
        <span className="text-[20vw] font-black uppercase italic tracking-tighter">SEASONAL PROS</span>
      </div>
    </footer>
  );
}