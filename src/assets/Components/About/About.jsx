import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, MapPin, Calendar, ArrowRight } from "lucide-react";

export default function About({ setIsFormOpen }) {
  const stats = [
    { label: "Years Pro", value: "12+", icon: <Calendar size={14} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Properties", value: "500+", icon: <MapPin size={14} />, color: "text-green-600", bg: "bg-green-50" },
    { label: "Expert Crew", value: "15", icon: <Users size={14} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Rating", value: "5.0", icon: <Award size={14} />, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center bg-white py-20 lg:py-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* --- LEFT SIDE: BRAND STORY --- */}
          <article className="lg:col-span-6 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }} // Animation repeats on scroll
              transition={{ duration: 0.6 }}
            >
              <p className="text-[10px] font-black uppercase tracking-[0.6em] text-blue-600 mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span> Established 2014
              </p>

              <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-slate-900 leading-[0.85] uppercase mb-8">
                Lawn Care <span className="text-blue-600 italic">&</span> <br/>
                <span className="text-green-600">Snow Plowing</span> Pros.
              </h1>

              <h2 className="text-slate-500 font-bold text-base leading-relaxed max-w-lg">
                Seasonal Pros is a locally owned property maintenance company. We provide 
                <span className="text-slate-900 font-extrabold"> year-round protection</span> for 
                residential and commercial properties.
              </h2>
            </motion.div>

            {/* Compact Stats Bar - Staggered Repeat Animation */}
            <div className="grid grid-cols-4 gap-3 max-w-md">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }} // Repeat
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
                >
                  <div className={`w-8 h-8 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center mb-2`} aria-hidden="true">
                    {stat.icon}
                  </div>
                  <p className="text-xl font-black text-slate-900 tracking-tighter leading-none">{stat.value}</p>
                  <p className="text-[7px] font-black uppercase tracking-widest text-slate-400 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* PRIMARY ACTION */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }} // Repeat
              transition={{ delay: 0.4 }}
            >
              <button 
                onClick={() => setIsFormOpen(true)}
                className="group relative flex items-center gap-6 px-12 py-6 bg-slate-900 text-white rounded-full font-black uppercase tracking-[0.3em] text-[11px] transition-all duration-300 hover:bg-blue-600 hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-4">
                  Partner With Us 
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </span>
              </button>
            </motion.div>
          </article>

          {/* --- RIGHT SIDE: VISUALS --- */}
          <motion.div 
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }} // Repeat
            transition={{ duration: 0.8 }}
          >
            <div className="relative z-10 aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl border-[8px] border-slate-50 group">
              <motion.img 
                src="/team.png" 
                alt="Seasonal Pros professional team" 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-50" />
            </div>

            {/* Trust Badge - Always floating but fades in with section */}
            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-xl p-5 rounded-[2rem] shadow-2xl border border-white/50 z-20 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Status</p>
                  <p className="text-sm font-black text-slate-900 uppercase">Fully Insured</p>
                </div>
              </div>
            </motion.div>

            <div className="absolute -bottom-10 -left-10 w-48 h-48 border-[20px] border-slate-50 rounded-full -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}