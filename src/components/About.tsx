import { motion } from 'motion/react';
import { MapPin, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#020617] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=600" 
                alt="Corporate Wear" 
                className="rounded-2xl w-full h-64 object-cover shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" 
                alt="Corporate Gifting" 
                className="rounded-2xl w-full h-64 object-cover shadow-2xl border border-white/10 mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Who We Are
            </h2>
            <p className="text-lg text-slate-300 mb-6">
              AG Agencies is a dynamic and modern supplier specializing in high-quality garments, safety workwear, corporate wear, and corporate gifting solutions. 
            </p>
            <p className="text-lg text-slate-300 mb-8">
              Though we are just starting out, our commitment to excellence, modern approach, and dedication to customer satisfaction set us apart. We believe in building lasting relationships through quality products and reliable service.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20">
                  <MapPin className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Based in Kolkata</h3>
                  <p className="text-slate-400">Strategically located in the cultural and commercial hub of Eastern India.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20">
                  <Target className="text-blue-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Pan-India Reach</h3>
                  <p className="text-slate-400">We seamlessly ship our products to businesses and organizations across all of India.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20">
                  <Users className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Modern Solutions</h3>
                  <p className="text-slate-400">Bringing a fresh, contemporary approach to traditional B2B supply chains.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
