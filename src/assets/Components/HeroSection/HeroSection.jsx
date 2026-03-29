import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Snowflake, Sun, Send } from "lucide-react";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will contact you shortly.");
    setIsFormOpen(false);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#F8FAFC] font-sans antialiased text-slate-900">
      
      {/* ================= CINEMATIC HERO ================= */}
      <section id="home" className="relative min-h-[100svh] lg:h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Main Background Image */}
        <img 
          src="/snowlawn.png" 
          className="absolute inset-0 w-full h-full object-cover object-top" 
          alt="Seasonal Landscape" 
        />
        
        {/* High-Contrast Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textShadow: "0px 4px 12px rgba(0, 0, 0, 0.9)" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.4em] mb-8">
              Est. 2026 • Premium Property Care
            </span>
            
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] uppercase tracking-tighter mb-10 text-balance">
              Reliable Care <br/> For <span className="text-blue-500">Every</span> Season
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsFormOpen(true)}
                className="group w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-blue-500/30 hover:bg-blue-700 transition-all"
              >
                <Snowflake size={18} /> Book Snow Plowing
              </motion.button>
              
              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsFormOpen(true)}
                className="group w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-2xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-3 shadow-2xl hover:bg-slate-50 transition-all"
              >
                <Sun size={18} className="text-green-500" /> Book Lawn Care
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
          <span className="text-[9px] font-bold text-white uppercase tracking-[0.3em]">Explore</span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* ================= QUOTE MODAL ================= */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => setIsFormOpen(false)} 
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" 
            />
            <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.9, opacity: 0, y: 20 }} 
                className="relative bg-white w-full max-w-lg p-10 rounded-[2.5rem] shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-black uppercase tracking-tighter">Request Quote</h3>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-4">
                    <input required type="text" placeholder="Full Name" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all" />
                    <input required type="tel" placeholder="Phone Number" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all" />
                    <input required type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all" />
                    <textarea placeholder="Service Details" rows="3" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all resize-none" />
                </div>
                <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-3">
                  <span>Send Request</span> <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}