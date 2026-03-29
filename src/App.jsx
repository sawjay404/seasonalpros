import React, { useState } from 'react'
import HeroSection from './assets/Components/HeroSection/HeroSection'
import Services from './assets/Components/Services/Services'
import About from './assets/Components/About/About'
import Portfolio from './assets/Components/Portfolio/Portfolio'
import Contact from './assets/Components/Contact/Contact'
import Footer from './assets/Components/Footer/Footer'
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import Navbar from './assets/Components/Navbar/Navbar'

const App = () => {
  // Only one state needed: to control the Quote Modal
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("Quote Request Sent! We'll contact you shortly.");
    setIsFormOpen(false);
  };

  return (
    <div className="bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* ================= GLOBAL QUOTE MODAL ================= */}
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
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-blue-600 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-black tracking-tighter uppercase leading-none">Get A Quote</h3>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-2">Professional Care Guaranteed</p>
                </div>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-black/10 rounded-full transition-colors">
                  <X size={28} />
                </button>
              </div>

              {/* Modal Form */}
              <form className="p-8 space-y-4" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Full Name" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                  <input required type="tel" placeholder="Phone" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                </div>
                <input required type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                <input required type="text" placeholder="Service Address" className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                
                <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center space-x-3 mt-4">
                  <span>Send Request</span>
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MAIN CONTENT ================= */}
      {/* We pass the trigger function to all components that have "Quote" buttons */}
      <Navbar setIsFormOpen={setIsFormOpen} />
      <HeroSection setIsFormOpen={setIsFormOpen} />
      <div id="services">
        <Services setIsFormOpen={setIsFormOpen} />
      </div>
      
      <div id="about">
        <About setIsFormOpen={setIsFormOpen} />
      </div>

      

      <div id="portfolio">
        <Portfolio />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />
      
    </div>
  )
}

export default App