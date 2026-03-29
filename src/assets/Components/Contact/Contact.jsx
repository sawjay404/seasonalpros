import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-16">
          <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em] block mb-4">
            Get a Free Quote
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9]">
            Ready to <span className="text-green-500">Transform</span> <br /> Your Property?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT SIDE: INFO */}
          <div className="space-y-12">
            <p className="text-xl text-slate-500 leading-relaxed max-w-md font-medium">
              Provide your property details below. We usually provide a custom quote within 2 hours of your request.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
                  <Phone size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Call Us</p>
                  <a href="tel:5550123456" className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    (555) 012-3456
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
                  <Mail size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email Us</p>
                  <a href="mailto:hello@seasonalpros.com" className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    hello@seasonalpros.com
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                <CheckCircle2 size={16} className="text-green-500" /> Fully Insured & Licensed
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: THE FORM */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-400">Full Name</label>
                        <input required type="text" className="w-full bg-white px-6 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all border border-slate-100" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-400">Phone Number</label>
                        <input required type="tel" className="w-full bg-white px-6 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all border border-slate-100" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-400">Property Address</label>
                      <div className="relative">
                        <MapPin size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                        <input required type="text" placeholder="123 Street Name, City" className="w-full bg-white pl-14 pr-6 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all border border-slate-100" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-400">Service Needed</label>
                      <select className="w-full bg-white px-6 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all border border-slate-100 appearance-none">
                        <option>Snow Plowing</option>
                        <option>Lawn Maintenance</option>
                        <option>Cleanup / Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-400">Message (Optional)</label>
                      <textarea rows="3" className="w-full bg-white px-6 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold transition-all border border-slate-100 resize-none" />
                    </div>

                    <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-blue-600/20 active:scale-95 transition-all flex items-center justify-center gap-3">
                      Send Quote Request <Send size={16} />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-blue-600 text-white p-12 rounded-[2.5rem] text-center h-full flex flex-col items-center justify-center shadow-2xl shadow-blue-500/40"
                >
                  <CheckCircle2 size={60} className="mb-6 text-green-400" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Request Sent</h3>
                  <p className="text-blue-100 font-bold leading-relaxed">
                    We've received your property details. One of our specialists will reach out shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-[10px] font-black uppercase tracking-widest border-b border-white/30 pb-1"
                  >
                    Send another request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}