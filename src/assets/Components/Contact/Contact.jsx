import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: "Call Us Directly",
      detail: "(555) 012-3456",
      sub: "Mon-Fri, 8am - 6pm",
      link: "tel:5550123456",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: <Mail size={24} />,
      title: "Email Support",
      detail: "hello@seasonalpros.com",
      sub: "24/7 Response Rate",
      link: "mailto:hello@seasonalpros.com",
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      icon: <MapPin size={24} />,
      title: "Service Area",
      detail: "Greater Metro Area",
      sub: "Available in 15+ Suburbs",
      link: "#",
      color: "text-blue-600",
      bg: "bg-blue-50"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          
          {/* --- LEFT SIDE: INFO --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div className="mb-12">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-600 mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span> Contact Us
              </h2>
              <h3 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 uppercase leading-[0.85] mb-8">
                Let's Talk <br/> <span className="text-green-600">Property.</span>
              </h3>
              <p className="text-slate-500 font-bold text-lg max-w-md leading-relaxed">
                Ready for a partner that actually shows up? We're on standby for your residential or commercial needs.
              </p>
            </div>

            <div className="space-y-4 mb-12">
              {contactInfo.map((info, i) => (
                <a 
                  key={i} 
                  href={info.link}
                  className="group flex items-center p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
                >
                  <div className={`p-4 ${info.bg} ${info.color} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <div className="ml-6">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">{info.title}</p>
                    <p className="text-2xl font-black text-slate-900 tracking-tighter leading-none">{info.detail}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-wider">{info.sub}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Emergency Dispatch Card */}
            <div className="bg-slate-900 p-8 rounded-[3rem] text-white flex items-center gap-6 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -mr-10 -mt-10" />
              <div className="bg-white/10 p-4 rounded-2xl relative z-10">
                <Clock className="text-blue-400" size={32} />
              </div>
              <div className="relative z-10">
                <h4 className="font-black uppercase tracking-tight text-xl leading-none mb-1">24/7 Snow Dispatch</h4>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Priority clearing for contract clients</p>
              </div>
            </div>
          </motion.div>

          {/* --- RIGHT SIDE: THE MAP (VIBRANT) --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative min-h-[600px] lg:min-h-full"
          >
            {/* Map Frame */}
            <div className="absolute inset-0 bg-white rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white group">
              <iframe 
                title="Service Area Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x5117f706139350!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1625500000000!5m2!1sen!2sus" 
                className="w-full h-full contrast-110 saturate-100" // REMOVED GRAYSCALE
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              {/* Vibrant Status Overlay */}
              <div className="absolute top-10 left-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </div>
                  <div>
                    <p className="font-black uppercase text-[10px] tracking-[0.2em] text-slate-900 leading-none">Status: Active</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Accepting New Properties</p>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute bottom-10 right-10 bg-blue-600 text-white p-6 rounded-3xl shadow-2xl transition-transform group-hover:scale-110 duration-500">
                <MapPin size={24} />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}