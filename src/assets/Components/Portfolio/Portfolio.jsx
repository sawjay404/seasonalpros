import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Snowflake, Sun, X, ArrowUpRight } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [selectedImg, setSelectedImg] = useState(null);

  const projects = [
    { id: 1, category: "winter", title: "NJ Commercial Clearing", img: "/winter1.jpg", size: "large" }, 
    { id: 2, category: "summer", title: "Precision Lawn Striping", img: "/summer1.jpg", size: "small" },
    { id: 3, category: "summer", title: "Full Estate Cleanup", img: "/summer2.jpg", size: "medium" },
    { id: 4, category: "winter", title: "Bergen County Residential", img: "/winter2.jpg", size: "small" },
    { id: 5, category: "winter", title: "Emergency De-Icing", img: "/winter3.jpg", size: "medium" },
    { id: 6, category: "summer", title: "Garden Bed Restoration", img: "/summer3.jpg", size: "small" },
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  // Updated Span Logic for 2-column Mobile + 3-column Desktop
  const getSpan = (size) => {
    switch (size) {
      // Mobile: Large takes full width (2 cols). Desktop: Takes 2/3 width.
      case "large": return "col-span-2 md:col-span-2 md:row-span-2 h-[250px] md:h-[600px]";
      // Mobile: Medium takes 1 col. Desktop: Takes 1 col but 2 rows tall.
      case "medium": return "col-span-1 md:col-span-1 md:row-span-2 h-[200px] md:h-[600px]";
      // Default Small
      default: return "col-span-1 md:col-span-1 md:row-span-1 h-[200px] md:h-[288px]";
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#F8FAFC] overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* --- Header --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-3">
               Precision Portfolio
            </span>
            <h3 className="text-4xl md:text-7xl font-black tracking-tighter text-slate-900 uppercase leading-none">
              The <span className="text-blue-600">Standard.</span>
            </h3>
          </div>

          {/* Filter Pills - Optimized for Mobile Scrolling */}
          <div className="flex bg-slate-200/50 backdrop-blur-md p-1 rounded-2xl border border-slate-200 w-fit mx-auto md:mx-0">
            {['all', 'winter', 'summer'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-5 md:px-6 py-2 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === type 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* --- Bento Grid: 2 columns on Mobile, 3 on Desktop --- */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 auto-rows-min"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                onClick={() => setSelectedImg(project)}
                className={`relative group cursor-pointer overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-white border border-slate-200 shadow-sm ${getSpan(project.size)}`}
              >
                {/* Background Image */}
                <motion.img 
                  layoutId={`img-${project.id}`}
                  src={project.img} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                {/* Content Layer */}
                <div className="absolute inset-0 z-20 p-4 md:p-8 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl backdrop-blur-md border border-white/20 ${
                      project.category === 'winter' ? 'bg-blue-600/20 text-blue-100' : 'bg-green-600/20 text-green-100'
                    }`}>
                      {project.category === 'winter' ? <Snowflake size={16} className="md:w-5 md:h-5" /> : <Sun size={16} className="md:w-5 md:h-5" />}
                    </div>
                  </div>

                  <div>
                    <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-1">
                      {project.category}
                    </p>
                    <h4 className="text-sm md:text-2xl font-black uppercase tracking-tighter leading-tight line-clamp-2 md:line-clamp-none">
                      {project.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- Bottom CTA --- */}
        <div className="mt-16 flex flex-col items-center">
            <button className="px-10 py-5 bg-slate-900 text-white rounded-full font-black uppercase tracking-widest text-[10px] transition-all hover:bg-blue-600 active:scale-95 shadow-lg">
              View All Projects
            </button>
        </div>
      </div>

      {/* --- Lightbox / Zoom View --- */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div 
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
            >
              <motion.img 
                layoutId={`img-${selectedImg.id}`}
                src={selectedImg.img}
                alt={selectedImg.title}
                className="w-full h-auto max-h-[70vh] object-contain rounded-3xl"
              />
              <div className="mt-6 text-center text-white">
                <h4 className="text-2xl font-black uppercase tracking-tighter">{selectedImg.title}</h4>
                <button className="mt-4 px-6 py-2 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}