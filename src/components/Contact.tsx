import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase">Contact Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-8">Let's Create <br />Something <span className="text-brand-gold">Great</span> Together</h2>
            <p className="text-white/60 mb-12">
              Ready to start your journey with Treasure Assured? Reach out to us for a consultation or to learn more about our services.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold border border-white/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-50 mb-1">Our Office</p>
                  <p className="text-sm font-medium">Area 11, UYK HEXAHUB, Suite B2, Balanga Cres, Garki, FCT</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold border border-white/10">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-50 mb-1">Call Us</p>
                  <p className="text-sm font-medium">+234 806 156 2112</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-gold border border-white/10">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-50 mb-1">Email Us</p>
                  <p className="text-sm font-medium">info@treasureassured.com</p>
                </div>
              </div>

              <a 
                href="https://wa.me/2348061562112"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500/10 text-green-500 border border-green-500/20 rounded-2xl font-bold hover:bg-green-500/20 transition-all"
              >
                <MessageCircle className="w-6 h-6" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 glass rounded-[3rem] border-white/10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-gold/50 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-gold/50 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-gold/50 transition-colors appearance-none">
                  <option>Community Development</option>
                  <option>Organizational Consulting</option>
                  <option>Business Support</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Message</label>
                <textarea rows={4} placeholder="How can we help?" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-gold/50 transition-colors resize-none" />
              </div>
              <button className="w-full py-5 bg-gold-gradient rounded-full font-bold flex items-center justify-center gap-3 shadow-xl shadow-brand-gold/20 hover:scale-[1.02] transition-transform">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <div className="w-full h-[400px] rounded-[3rem] glass border-white/10 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-brand-gold/5 animate-pulse" />
          <div className="relative text-center">
            <MapPin className="w-12 h-12 text-brand-gold mx-auto mb-4" />
            <p className="font-display font-bold text-xl uppercase tracking-widest">Abuja, Nigeria</p>
            <p className="text-sm opacity-60">Garki, Federal Capital Territory</p>
          </div>
        </div>
      </div>
    </section>
  );
}
