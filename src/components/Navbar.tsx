import { useState, useEffect } from 'react';
import { Menu, X, Facebook, Instagram, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'For Buyers', href: '#buyer' },
    { name: 'Partner With Us', href: '#supplier' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-blue-950 font-black text-xl group-hover:bg-amber-400 transition-colors shadow-md">
              AG
            </div>
            <span className="font-bold text-2xl tracking-tight text-white">
              Agencies
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a href={link.href} className="font-medium text-slate-300 hover:text-amber-500 transition-colors text-xs lg:text-sm uppercase tracking-wider py-6">
                  {link.name}
                </a>
                {link.name === 'Products' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-[600px] bg-[#020617]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-6 grid grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Garments',
                        description: 'High-quality fabrics and modern designs.',
                        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=200',
                      },
                      {
                        title: 'Safety Workwear',
                        description: 'Industry-standard protective gear.',
                        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=200',
                      },
                      {
                        title: 'Corporate Wear',
                        description: 'Professional and elegant uniforms.',
                        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=200',
                      },
                      {
                        title: 'Corporate Gifting',
                        description: 'Thoughtful and premium gifts.',
                        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=200',
                      },
                    ].map((cat, idx) => (
                      <a key={idx} href="#products" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group/item">
                        <img src={cat.image} alt={cat.title} className="w-16 h-16 rounded-lg object-cover border border-white/10" referrerPolicy="no-referrer" />
                        <div>
                          <h4 className="text-white font-bold text-sm group-hover/item:text-amber-500 transition-colors">{cat.title}</h4>
                          <p className="text-slate-400 text-xs mt-1">{cat.description}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="flex items-center gap-4 pl-4 border-l border-white/10">
              <a href="https://facebook.com" className="text-slate-300 hover:text-amber-500 transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" className="text-slate-300 hover:text-amber-500 transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="mailto:contact@agagencies.com" className="text-slate-300 hover:text-amber-500 transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>

            <a href="#footer" className="bg-amber-500 hover:bg-amber-400 text-blue-950 px-5 py-2 rounded-full font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm">
              Contact Us
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-amber-500 p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-[#020617] shadow-xl border-t border-white/10"
        >
          <div className="flex flex-col px-6 py-6 gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-300 font-medium text-lg hover:text-amber-500 uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center gap-6 pt-4 border-t border-white/10">
              <a href="https://facebook.com" className="text-slate-300 hover:text-amber-500 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://instagram.com" className="text-slate-300 hover:text-amber-500 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="mailto:contact@agagencies.com" className="text-slate-300 hover:text-amber-500 transition-colors">
                <Mail size={24} />
              </a>
            </div>

            <a 
              href="#footer" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-amber-500 text-blue-950 text-center px-6 py-3.5 rounded-lg font-bold mt-2"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
