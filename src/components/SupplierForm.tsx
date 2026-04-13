import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function SupplierForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="supplier" className="py-24 bg-[#020617] relative overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-400/5 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/50 border border-blue-800 text-amber-400 font-bold text-sm mb-6 uppercase tracking-wider">
              Supply Chain Partnership
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Grow Your Business <span className="text-amber-500">With Us</span>
            </h2>
            <p className="text-lg text-blue-100/80 mb-8 leading-relaxed">
              Are you a manufacturer or distributor of high-quality garments, safety gear, or corporate gifts? AG Agencies is expanding its network. <strong className="text-amber-400 font-semibold">We welcome domestic and international partners, including suppliers from China and worldwide.</strong>
            </p>
            
            <div className="space-y-6 mb-10">
              {[
                { title: 'Global & Nationwide Reach', desc: 'Distribute your products across India and partner with a growing international network.' },
                { title: 'International Partnerships', desc: 'Seamless onboarding for Chinese and global manufacturers with clear communication.' },
                { title: 'Growth Opportunities', desc: 'Scale your manufacturing with our increasing corporate demand.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-blue-900/50 flex items-center justify-center shrink-0 group-hover:bg-amber-500 transition-colors duration-300 border border-white/5">
                    <CheckCircle2 className="text-amber-500 group-hover:text-blue-950 transition-colors duration-300" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{item.title}</h4>
                    <p className="text-blue-200/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              {/* Form background accent */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl"></div>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="text-green-500" size={48} />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Application Success!</h3>
                  <p className="text-blue-100/70 text-lg max-w-md mx-auto">
                    Our procurement team will review your catalog and pricing details. We'll be in touch to discuss potential collaboration.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-10 text-amber-500 font-bold hover:text-amber-400 underline underline-offset-8"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <div className="w-1 h-8 bg-amber-500 rounded-full"></div>
                    Supplier Onboarding
                  </h3>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-bold text-blue-200 ml-1">Contact Person</label>
                      <input required type="text" id="firstName" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-bold text-blue-200 ml-1">Company Name</label>
                      <input required type="text" id="company" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="Unit Name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="country" className="text-sm font-bold text-blue-200 ml-1">Country</label>
                      <input required type="text" id="country" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="India, China..." />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-blue-200 ml-1">Business Email</label>
                      <input required type="email" id="email" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="sales@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-bold text-blue-200 ml-1">Phone Number</label>
                      <input required type="tel" id="phone" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="+91 00000 00000" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="category" className="text-sm font-bold text-blue-200 ml-1">Product Category</label>
                      <select required id="category" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-[#020617] text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all appearance-none">
                        <option value="" className="bg-[#020617]">Select Category</option>
                        <option value="garments" className="bg-[#020617]">Garments</option>
                        <option value="safety" className="bg-[#020617]">Safety Workwear</option>
                        <option value="corporate" className="bg-[#020617]">Corporate Wear</option>
                        <option value="gifting" className="bg-[#020617]">Corporate Gifting</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="pricing" className="text-sm font-bold text-blue-200 ml-1">Quotation Range (per unit)</label>
                      <input required type="text" id="pricing" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="e.g. ₹150 - ₹450" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="gstNumber" className="text-sm font-bold text-blue-200 ml-1">GST Number</label>
                    <input required type="text" id="gstNumber" className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all" placeholder="22AAAAA0000A1Z5" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-blue-200 ml-1">Capacity & Pricing Details</label>
                    <textarea id="message" rows={4} className="w-full px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all resize-none" placeholder="Describe your manufacturing capacity and standard pricing structures..."></textarea>
                  </div>

                  <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-blue-950 font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-500/20 group">
                    Submit Supplier Application
                    <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
