import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, MapPin, Calendar, ArrowRight } from "lucide-react";

export default function About({ setIsFormOpen }) {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 1024;

  const stats = [
    { label: "Years Pro", value: "12+", icon: <Calendar size={14} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Properties", value: "500+", icon: <MapPin size={14} />, color: "text-green-600", bg: "bg-green-50" },
    { label: "Expert Crew", value: "15", icon: <Users size={14} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Rating", value: "5.0", icon: <Award size={14} />, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center bg-white py-16 lg:py-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* --- IMAGE SIDE: NOW SMALLER & TOP-ALIGNED ON MOBILE --- */}
          <motion.div 
            className="lg:col-span-6 relative flex justify-center lg:block order-first lg:order-last"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            {/* Image Container: Constrained on mobile */}
            <div className="relative z-10 w-full max-w-[300px] md:max-w-md lg:max-w-none aspect-square lg:aspect-[4/5] rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-2xl border-[6px] lg:border-[8px] border-slate-50 group">
              <motion.img 
                src="/team.png" 
                alt="Seasonal Pros professional team" 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-50" />
            </div>

            {/* Trust Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 lg:-right-4 bg-white/95 backdrop-blur-xl p-3 lg:p-5 rounded-2xl lg:rounded-[2rem] shadow-2xl border border-white/50 z-20"
            >
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-green-500 rounded-lg lg:rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                  <ShieldCheck size={isMobile ? 16 : 20} />
                </div>
                <div>
                  <p className="text-[6px] lg:text-[8px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Status</p>
                  <p className="text-[10px] lg:text-sm font-black text-slate-900 uppercase leading-none">Fully Insured</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative element hidden on very small screens to save space */}
            <div className="absolute -bottom-6 -left-6 lg:-bottom-10 lg:-left-10 w-32 h-32 lg:w-48 lg:h-48 border-[12px] lg:border-[20px] border-slate-50 rounded-full -z-10 hidden sm:block" />
          </motion.div>

          {/* --- TEXT SIDE --- */}
          <article className="lg:col-span-6 space-y-8 lg:space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em] lg:tracking-[0.6em] text-blue-600 mb-4 flex items-center gap-3">
                <span className="w-6 lg:w-8 h-[2px] bg-blue-600"></span> Established 2014
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 leading-[0.9] lg:leading-[0.85] uppercase mb-6 lg:mb-8">
                Lawn Care <span className="text-blue-600 italic">&</span> <br/>
                <span className="text-green-600">Snow Plowing</span> Pros.
              </h1>

              <h2 className="text-slate-500 font-bold text-sm lg:text-base leading-relaxed max-w-lg">
                Seasonal Pros is a locally owned property maintenance company. We provide 
                <span className="text-slate-900 font-extrabold"> year-round protection</span> for 
                residential and commercial properties.
              </h2>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-2 lg:gap-3 max-w-md">
              {stats.map((stat, i) => (
                <div 
                  key={i}
                  className="bg-slate-50 p-2 lg:p-4 rounded-xl lg:rounded-2xl border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
                >
                  <div className={`w-6 h-6 lg:w-8 lg:h-8 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center mb-1 lg:mb-2`}>
                    {stat.icon}
                  </div>
                  <p className="text-sm lg:text-xl font-black text-slate-900 tracking-tighter leading-none">{stat.value}</p>
                  <p className="text-[5px] lg:text-[7px] font-black uppercase tracking-widest text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2 }}
            >
              <button 
                onClick={() => setIsFormOpen(true)}
                className="group w-full sm:w-auto flex items-center justify-center gap-4 px-10 lg:px-12 py-5 lg:py-6 bg-slate-900 text-white rounded-full font-black uppercase tracking-[0.2em] lg:tracking-[0.3em] text-[10px] lg:text-[11px] transition-all hover:bg-blue-600 active:scale-95 shadow-xl"
              >
                <span>Partner With Us</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>
          </article>

        </div>
      </div>
    </section>
  );
}