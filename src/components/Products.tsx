import { motion } from 'motion/react';
import { Shirt, HardHat, Briefcase, Gift } from 'lucide-react';

const categories = [
  {
    id: 'garments',
    title: 'Garments',
    description: 'High-quality fabrics and modern designs for everyday comfort and durability.',
    icon: Shirt,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'safety',
    title: 'Safety Workwear',
    description: 'Industry-standard protective gear ensuring safety without compromising mobility.',
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'corporate',
    title: 'Corporate Wear',
    description: 'Professional and elegant uniforms that represent your brand with pride.',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'gifting',
    title: 'Corporate Gifting',
    description: 'Thoughtful and premium gifts to appreciate your clients and employees.',
    icon: Gift,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-[#020617] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Offerings</h2>
          <p className="text-lg text-slate-400">
            Discover our comprehensive range of products designed to meet the diverse needs of modern businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-white/10 hover:border-amber-500/50 transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-950/40 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-blue-950/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-md text-amber-500 border border-white/10">
                  <category.icon size={20} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
                  {category.title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
