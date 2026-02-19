import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Phone, Send } from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Project Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Quote Request Sent! We will contact you shortly.");
    setIsFormOpen(false);
  };

  return (
    <div className="bg-white text-gray-900 overflow-x-hidden font-sans antialiased">
      
      {/* ================= QUOTE MODAL (Now Blue) ================= */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="bg-blue-600 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-black tracking-tighter uppercase">Get Free Quote</h3>
                  <p className="text-blue-100 text-sm font-bold uppercase tracking-wider">All fields required</p>
                </div>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-black/10 rounded-full transition-colors">
                  <X size={28} />
                </button>
              </div>

              <form className="p-8 space-y-4" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 ml-1">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 ml-1">Phone Number</label>
                    <input required type="tel" placeholder="(555) 000-0000" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 ml-1">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 ml-1">Service Address</label>
                  <input required type="text" placeholder="123 Main St, City, State" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold transition-all" />
                </div>
                
                <button type="submit" className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-200 transition-all flex items-center justify-center space-x-3 mt-4 active:scale-95">
                  <span>Send Request</span>
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= NAVBAR ================= */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled || isOpen ? "bg-white shadow-xl py-4" : "bg-transparent py-7"
        }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
          
          <a href="/" className="text-2xl md:text-3xl font-black tracking-tighter z-[110] flex items-center">
            <span className={scrolled || isOpen ? "text-blue-600" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"}>SEASONAL</span>
            <span className="text-green-500 ml-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">PROS</span>
          </a>
          
          <div className={`hidden lg:flex space-x-10 text-[18px] font-bold tracking-tight ${
            scrolled || isOpen ? "text-gray-900" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          }`}>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="relative group transition-all duration-300 hover:text-blue-600">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="tel:1234567890" className={`flex items-center space-x-2 text-[13px] md:text-base font-bold ${
              scrolled || isOpen ? "text-gray-800" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            }`}>
              <Phone size={18} className="text-blue-500" />
              <span className="whitespace-nowrap">(555) 012-3456</span>
            </a>

            <button 
              onClick={() => setIsFormOpen(true)}
              className="hidden sm:block px-6 md:px-8 py-3.5 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl active:scale-95"
            >
              Get Quote
            </button>

            <button className="lg:hidden z-[110] p-2 rounded-lg bg-black/10 backdrop-blur-sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} className="text-gray-900" /> : <Menu className={scrolled ? "text-gray-900" : "text-white"} size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
              className="fixed inset-0 bg-white z-[105] flex flex-col justify-center items-center space-y-10 lg:hidden"
            >
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-4xl font-black uppercase tracking-tighter text-gray-900" onClick={() => setIsOpen(false)}>
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => { setIsOpen(false); setIsFormOpen(true); }}
                className="px-14 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xl tracking-widest active:scale-95"
              >
                  Get Quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col md:block">
        <div className="absolute inset-0 w-full h-full bg-slate-200">
          <img src="/snowlawn.png" className="w-full h-full object-cover object-[25%_center] md:object-left opacity-95" alt="Snow" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
        </div>

        <div 
          className="absolute inset-0 w-full h-full overflow-hidden border-t-4 md:border-t-0 md:border-l-4 border-white/20"
          style={{ clipPath: isMobile ? "polygon(0 65%, 100% 50%, 100% 80%, 0 100%)" : "polygon(65% 0, 100% 0, 100% 100%, 35% 100%)" }}
        >
          <img src="/snowlawn.png" className="w-full h-full object-cover object-[75%_15%] md:object-right opacity-95" alt="Lawn" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 h-full flex flex-col justify-between py-32 md:grid md:grid-cols-2 md:items-end md:pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter drop-shadow-2xl mb-6">RELIABLE <br/><span className="text-blue-500 uppercase">Snow</span> PLOWING</h1>
            <button onClick={() => setIsFormOpen(true)} className="group flex items-center space-x-3 w-fit px-8 py-4 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-700 transition-all">
              <span>Winter Quote</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col items-start md:items-end md:text-right mt-auto pb-20 md:pb-0">
            <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-2xl mb-6">EXPERT <br/><span className="text-green-500">LAWN</span> CARE</h2>
            <button onClick={() => setIsFormOpen(true)} className="group flex items-center space-x-3 w-fit px-8 py-4 bg-green-600 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-green-700 transition-all">
              <span>Summer Quote</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}