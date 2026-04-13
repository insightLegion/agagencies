import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, CheckCircle2, Send, ArrowRight } from 'lucide-react';

export default function BuyerForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="buyer" className="py-24 bg-[#020617] relative overflow-hidden border-t border-white/5">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-blue-900 to-amber-500"></div>
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-900/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-500 font-bold text-sm mb-4 uppercase tracking-wider border border-amber-500/20"
          >
            <ShoppingBag size={16} />
            For Bulk Buyers & Corporates
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Get a <span className="text-amber-500">Custom Quotation</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Looking for bulk supplies? Whether it's uniforms for your entire workforce or premium corporate gifts, we provide competitive pricing and tailored solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Info Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-blue-950/40 backdrop-blur-md rounded-3xl p-8 text-white shadow-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-amber-500" />
                Why Buy From Us?
              </h3>
              <ul className="space-y-5">
                {[
                  { title: 'Competitive Bulk Pricing', desc: 'Direct-from-source rates for large orders.' },
                  { title: 'Custom Branding', desc: 'Logo embroidery, printing, and custom packaging.' },
                  { title: 'Quality Assurance', desc: 'Rigorous checks on every single unit shipped.' },
                  { title: 'Timely Delivery', desc: 'Reliable logistics across all major Indian cities.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-amber-400">{item.title}</h4>
                      <p className="text-blue-100/60 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl relative">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-24 h-24 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-amber-500/20">
                    <CheckCircle2 className="text-blue-950" size={48} />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Quotation Request Sent!</h3>
                  <p className="text-slate-400 text-lg max-w-md mx-auto">
                    We've received your request. Our sales team will prepare a custom quote and contact you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-10 bg-amber-500 text-blue-950 px-8 py-3 rounded-xl font-bold hover:bg-amber-400 transition-all"
                  >
                    Send Another Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="buyerName" className="text-sm font-bold text-slate-300 ml-1">Full Name</label>
                      <input required type="text" id="buyerName" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="buyerCompany" className="text-sm font-bold text-slate-300 ml-1">Organization Name</label>
                      <input required type="text" id="buyerCompany" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white" placeholder="Acme Corp" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="buyerEmail" className="text-sm font-bold text-slate-300 ml-1">Work Email</label>
                      <input required type="email" id="buyerEmail" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white" placeholder="john@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="buyerPhone" className="text-sm font-bold text-slate-300 ml-1">Contact Number</label>
                      <input required type="tel" id="buyerPhone" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="buyerCategory" className="text-sm font-bold text-slate-300 ml-1">Product Interest</label>
                      <select required id="buyerCategory" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white appearance-none">
                        <option value="" className="bg-[#020617]">Select Category</option>
                        <option value="garments" className="bg-[#020617]">Garments</option>
                        <option value="safety" className="bg-[#020617]">Safety Workwear</option>
                        <option value="corporate" className="bg-[#020617]">Corporate Wear</option>
                        <option value="gifting" className="bg-[#020617]">Corporate Gifting</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="buyerBudget" className="text-sm font-bold text-slate-300 ml-1">Estimated Budget / Target Price</label>
                      <input required type="text" id="buyerBudget" className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white" placeholder="e.g. ₹50,000 or ₹300/unit" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="buyerMessage" className="text-sm font-bold text-slate-300 ml-1">Specific Requirements (Quantity, Sizes, Customization)</label>
                    <textarea id="buyerMessage" rows={4} className="w-full px-5 py-3 rounded-xl border border-white/10 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all bg-white/5 text-white resize-none" placeholder="Please describe your bulk requirement in detail..."></textarea>
                  </div>

                  <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-blue-950 font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-500/20 group">
                    Request Custom Quotation
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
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
