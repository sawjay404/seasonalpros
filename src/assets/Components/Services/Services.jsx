import React from "react";
import { motion } from "framer-motion";
import { Snowflake, Sun, Check } from "lucide-react";

export default function Services({ setIsFormOpen }) {
  const serviceList = [
    {
      title: "SNOW PLOWING",
      icon: <Snowflake size={32} />,
      items: ["24/7 Storm Monitoring", "Residential Driveways", "Sidewalk De-Icing"],
      accentColor: "text-blue-600",
      btnColor: "bg-blue-600",
      iconBg: "bg-blue-50",
      shadow: "shadow-blue-200/20"
    },
    {
      title: "LAWN MOWING",
      icon: <Sun size={32} />,
      items: ["Weekly Precision Cuts", "Professional Edging", "Debris Removal"],
      accentColor: "text-green-600",
      btnColor: "bg-green-600",
      iconBg: "bg-green-50",
      shadow: "shadow-green-200/20"
    },
    {
      title: "PROPERTY CLEANUPS",
      icon: <Check size={32} />,
      items: ["Spring & Fall Prep", "Mulch & Bed Care", "Waste Hauling"],
      accentColor: "text-slate-900",
      btnColor: "bg-slate-900",
      iconBg: "bg-slate-100",
      shadow: "shadow-slate-200/20"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", damping: 20, stiffness: 100 } 
    },
  };

  return (
    <section id="services" className="py-32 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section - Re-animates on Scroll */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 0.5, letterSpacing: "0.5em" }}
            viewport={{ once: false }} // REPEAT ON SCROLL
            transition={{ duration: 0.8 }}
            className="text-[10px] font-black uppercase text-slate-500 mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }} // REPEAT ON SCROLL
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 italic uppercase leading-none"
          >
            Core <span className="text-blue-600 not-italic">Services</span>
          </motion.h3>
        </div>

        {/* Services Grid - Re-animates on Scroll */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }} // REPEAT ON SCROLL
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {serviceList.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -15 }}
              className={`group bg-white rounded-[4rem] p-12 flex flex-col justify-between border border-slate-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 relative overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full ${service.btnColor}`} />

              <div>
                <div className={`w-20 h-20 rounded-[2.2rem] flex items-center justify-center mb-10 shadow-xl shadow-slate-200 transition-transform group-hover:scale-110 group-hover:rotate-6 duration-500 ${service.iconBg} ${service.accentColor}`}>
                  {service.icon}
                </div>

                <h4 className="text-4xl font-black tracking-tighter leading-[0.85] mb-8 text-slate-900 uppercase">
                  {service.title.split(' ')[0]} <br/>
                  <span className="text-slate-300 group-hover:text-blue-600 transition-colors duration-500">
                    {service.title.split(' ')[1]}
                  </span>
                </h4>

                <ul className="space-y-5 mb-14">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 group/item">
                      <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${service.btnColor} opacity-20 group-hover/item:opacity-100 group-hover/item:scale-125`} />
                      <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button 
                onClick={() => setIsFormOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-6 rounded-[2rem] font-black uppercase tracking-[0.25em] text-[10px] text-white shadow-2xl transition-all duration-300 ${service.btnColor} hover:brightness-110`}
              >
                Get Quote
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}