import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Snowflake, Sun, X } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [selectedImg, setSelectedImg] = useState(null);

  // Update these paths to match your actual filenames in the /public folder
  const projects = [
    { id: 1, category: "winter", title: "NJ Commercial Clearing", img: "/winter1.jpg" }, 
    { id: 2, category: "summer", title: "Precision Lawn Striping", img: "/summer1.jpg" },
    { id: 3, category: "summer", title: "Full Estate Cleanup", img: "/summer2.jpg" },
    { id: 4, category: "winter", title: "Bergen County Residential", img: "/winter2.jpg" },
    { id: 5, category: "winter", title: "Emergency De-Icing", img: "/winter3.jpg" },
    { id: 6, category: "summer", title: "Garden Bed Restoration", img: "/summer3.jpg" },
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="gallery" className="py-24 bg-white overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header & Filter --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-4 flex items-center gap-3">
               <span className="w-8 h-[2px] bg-blue-600"></span> New Jersey Portfolio
            </h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 uppercase leading-none">
              The <span className="text-green-600 italic">Standard.</span>
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200"
          >
            {['all', 'winter', 'summer'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  filter === type 
                  ? "bg-white text-slate-900 shadow-lg" 
                  : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {type}
              </button>
            ))}
          </motion.div>
        </div>

        {/* --- Masonry Image Grid --- */}
        <motion.div 
          layout
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedImg(project)}
                className="relative group cursor-zoom-in overflow-hidden rounded-[2.5rem] bg-slate-100 border border-slate-100 shadow-sm"
              >
                {/* Image */}
                <motion.img 
                  layoutId={`img-${project.id}`}
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${
                        project.category === 'winter' ? 'text-blue-400' : 'text-green-400'
                      }`}>
                        {project.category === 'winter' ? 'Winter Ops' : 'Summer Maintenance'}
                      </p>
                      <h4 className="text-white text-2xl font-black uppercase tracking-tighter leading-none">
                        {project.title}
                      </h4>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl">
                      <Maximize2 size={20} />
                    </div>
                  </div>
                </div>

                {/* Seasonal Tag */}
                <div className="absolute top-6 right-6 z-10">
                  <div className={`p-3 rounded-2xl backdrop-blur-xl border border-white/20 ${
                    project.category === 'winter' ? 'bg-blue-600/30 text-white' : 'bg-green-600/30 text-white'
                  }`}>
                    {project.category === 'winter' ? <Snowflake size={18} /> : <Sun size={18} />}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- LIGHTBOX (ZOOM VIEW) --- */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            >
              <motion.div 
                className="relative max-w-5xl w-full h-full flex items-center justify-center"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
              >
                <button className="absolute top-0 right-0 m-4 p-4 text-white hover:bg-white/10 rounded-full transition-colors z-50">
                  <X size={32} />
                </button>
                
                <motion.img 
                  layoutId={`img-${selectedImg.id}`}
                  src={selectedImg.img}
                  alt={selectedImg.title}
                  className="max-w-full max-h-full object-contain rounded-[2rem] shadow-[0_0_100px_rgba(0,0,0,0.5)]"
                />

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center w-full">
                   <h4 className="text-white text-3xl font-black uppercase tracking-tighter">{selectedImg.title}</h4>
                   <p className="text-blue-400 font-black uppercase tracking-widest text-[10px] mt-2">NJ Seasonal Pros Exclusive</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Bottom CTA --- */}
        <div className="mt-24 text-center">
             <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-16 py-6 bg-slate-900 text-white rounded-full font-black uppercase tracking-[0.3em] text-[11px] transition-all duration-300 hover:bg-blue-600 hover:shadow-2xl active:scale-95"
            >
              Request Same-Day Quote
            </button>
        </div>
      </div>
    </section>
  );
}