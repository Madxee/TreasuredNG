import { motion } from 'motion/react';
import { Landmark, Twitter, Linkedin, Facebook, Instagram, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center">
                <Landmark className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl">TREASURE <span className="text-brand-gold">ASSURED</span></span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Building trust and empowering communities across Nigeria through strategic consulting and professional development solutions.
            </p>
            <div className="flex gap-4 mt-8">
              {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                <motion.a 
                  key={i} 
                  href="#" 
                  whileHover={{ y: -5, color: '#F5B041' }}
                  className="w-10 h-10 glass border-white/10 rounded-full flex items-center justify-center transition-colors text-white/60"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-sm text-white/50 hover:text-brand-gold transition-colors flex items-center gap-2 group">
                    <ChevronRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 uppercase tracking-widest">Services</h4>
            <ul className="space-y-4">
              {['Community Development', 'Organizational Consulting', 'Project Management', 'Business Support'].map((link) => (
                <li key={link}>
                  <a href="#services" className="text-sm text-white/50 hover:text-brand-gold transition-colors flex items-center gap-2 group">
                    <ChevronRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-8 uppercase tracking-widest">Stay Updated</h4>
            <p className="text-sm text-white/40 mb-6">Subscribe to our newsletter for the latest insights in consulting and development.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email Address" className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-3 text-xs focus:outline-none focus:border-brand-gold" />
              <button className="p-3 bg-brand-gold text-brand-black rounded-full hover:scale-105 transition-transform">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Treasure Assured Nigeria Limited. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
