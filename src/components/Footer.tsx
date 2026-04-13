import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#020617] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-blue-950 font-bold text-xl">
                AG
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                Agencies
              </span>
            </div>
            <p className="text-slate-400 mb-6">
              Your trusted partner for garments, safety workwear, and corporate gifting. Delivering excellence across India.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-blue-950 transition-all">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-blue-950 transition-all">
                <Instagram size={20} />
              </a>
              <a href="mailto:contact@agagencies.com" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-blue-950 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-400 hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#products" className="text-slate-400 hover:text-amber-500 transition-colors">Our Products</a></li>
              <li><a href="#buyer" className="text-slate-400 hover:text-amber-500 transition-colors">For Buyers</a></li>
              <li><a href="#supplier" className="text-slate-400 hover:text-amber-500 transition-colors">Partner With Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#products" className="text-slate-400 hover:text-amber-500 transition-colors">Garments</a></li>
              <li><a href="#products" className="text-slate-400 hover:text-amber-500 transition-colors">Safety Workwear</a></li>
              <li><a href="#products" className="text-slate-400 hover:text-amber-500 transition-colors">Corporate Wear</a></li>
              <li><a href="#products" className="text-slate-400 hover:text-amber-500 transition-colors">Corporate Gifting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 shrink-0 mt-1" size={20} />
                <span className="text-slate-400">Kolkata, West Bengal<br/>India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-500 shrink-0" size={20} />
                <a href="tel:+919876543210" className="text-slate-400 hover:text-amber-500 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-500 shrink-0" size={20} />
                <a href="mailto:info@agagencies.in" className="text-slate-400 hover:text-amber-500 transition-colors">info@agagencies.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} AG Agencies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
