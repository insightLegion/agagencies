import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, Award } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400"
  ];

  const scrollTo = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.children[0] as HTMLElement;
    if (child) {
      const itemWidth = child.offsetWidth + 16; // 16px is gap-4
      container.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.children[0] as HTMLElement;
    if (child) {
      const itemWidth = child.offsetWidth + 16;
      const newIndex = Math.round(container.scrollLeft / itemWidth);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < images.length) {
        setActiveIndex(newIndex);
      }
    }
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % images.length;
      scrollTo(nextIndex);
    }, 3000);
    return () => clearInterval(interval);
  }, [activeIndex, isHovered]);

  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-[#020617] relative overflow-hidden min-h-screen flex items-center">
      {/* Blue liquid glass background effect */}
      <div className="absolute inset-0 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-gradient-3.svg')] bg-center bg-cover opacity-30 mix-blend-overlay"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-blue-600/10 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-amber-500/5 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left side: Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/30 backdrop-blur-md border border-white/10 text-amber-400 font-medium text-sm mb-6 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Premium Quality Supplier in India
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Garments, Safety Workwear & Corporate Gifting
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              AG Agencies is your trusted partner for high-quality supplies. Based in Kolkata, delivering reliable solutions to businesses across India.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#products" className="bg-amber-500 hover:bg-amber-400 text-blue-950 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2 group">
                Explore Products
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a href="#buyer" className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Get Quotation
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 pt-8 border-t border-white/5">
              <div className="flex flex-col items-center lg:items-start gap-2">
                <ShieldCheck className="text-amber-500" size={24} />
                <span className="text-white/80 font-medium text-xs md:text-sm">Premium Quality</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Truck className="text-amber-500" size={24} />
                <span className="text-white/80 font-medium text-xs md:text-sm">Pan-India Delivery</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Award className="text-amber-500" size={24} />
                <span className="text-white/80 font-medium text-xs md:text-sm">Trusted Partner</span>
              </div>
            </div>
          </motion.div>

          {/* Right side: Scrolling images */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 w-full overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto gap-4 pb-6 pt-4 snap-x snap-mandatory cursor-grab active:cursor-grabbing px-4 -mx-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {images.map((src, idx) => (
                <img 
                  key={idx}
                  alt={`Product ${idx + 1}`} 
                  className="w-48 h-64 md:w-56 md:h-72 rounded-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 object-cover flex-shrink-0 snap-center shadow-2xl border border-white/10 bg-white/5" 
                  src={src} 
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="flex justify-center lg:justify-end gap-2 mt-4">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-8 bg-amber-500' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
