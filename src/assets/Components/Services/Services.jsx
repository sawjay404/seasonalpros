import React from "react";
import { motion } from "framer-motion";
import { Snowflake, Sun, Check } from "lucide-react";

export default function Services({ setIsFormOpen }) {
  const serviceList = [
    {
      title: "SNOW PLOWING",
      icon: <Snowflake className="w-5 h-5 md:w-8 md:h-8" />,
      items: ["24/7 Monitoring", "Residential", "De-Icing"],
      accentColor: "text-blue-600",
      btnColor: "bg-blue-600",
      iconBg: "bg-blue-50",
      shadow: "shadow-blue-200/20"
    },
    {
      title: "LAWN MOWING",
      icon: <Sun className="w-5 h-5 md:w-8 md:h-8" />,
      items: ["Weekly Precision", "Edging", "Debris"],
      accentColor: "text-green-600",
      btnColor: "bg-green-600",
      iconBg: "bg-green-50",
      shadow: "shadow-green-200/20"
    },
    {
      title: "PROPERTY CLEANUPS",
      icon: <Check className="w-5 h-5 md:w-8 md:h-8" />,
      items: ["Spring/Fall Prep", "Mulch Care", "Waste Haul"],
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
    <section id="services" className="py-20 md:py-32 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 md:px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 0.5, letterSpacing: "0.5em" }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="text-[8px] md:text-[10px] font-black uppercase text-slate-500 mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-8xl font-black tracking-tighter text-slate-900 italic uppercase leading-none"
          >
            Core <span className="text-blue-600 not-italic">Services</span>
          </motion.h3>
        </div>

        {/* Forced 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-3 gap-2 md:gap-10"
        >
          {serviceList.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -15 }}
              className="group bg-white rounded-[1.5rem] md:rounded-[4rem] p-3 md:p-12 flex flex-col justify-between border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full"
            >
              <div className={`absolute top-0 right-0 w-12 h-12 md:w-32 md:h-32 opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full ${service.btnColor}`} />

              <div>
                <div className={`w-8 h-8 md:w-20 md:h-20 rounded-lg md:rounded-[2.2rem] flex items-center justify-center mb-4 md:mb-10 shadow-lg transition-transform group-hover:scale-110 duration-500 ${service.iconBg} ${service.accentColor}`}>
                  {service.icon}
                </div>

                <h4 className="text-[9px] md:text-4xl font-black tracking-tighter leading-tight md:leading-[0.85] mb-4 md:mb-8 text-slate-900 uppercase">
                  {service.title.split(' ')[0]} <br className="hidden md:block" />
                  <span className="text-slate-300 group-hover:text-blue-600 transition-colors duration-500">
                    {service.title.split(' ')[1]}
                  </span>
                </h4>

                {/* Hidden on mobile to keep the 3-column grid clean */}
                <ul className="hidden md:block space-y-5 mb-14">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 group/item">
                      <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${service.btnColor} opacity-20 group-hover/item:opacity-100`} />
                      <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">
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
                className={`w-full py-3 md:py-6 rounded-lg md:rounded-[2rem] font-black uppercase tracking-widest text-[7px] md:text-[10px] text-white transition-all duration-300 ${service.btnColor} hover:brightness-110`}
              >
                {window.innerWidth < 768 ? "Quote" : "Get Quote"}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}