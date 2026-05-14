import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, Heart } from 'lucide-react';

const stats = [
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
  { label: 'Active Partnerships', value: 45, suffix: '+' },
  { label: 'Successful Projects', value: 1200, suffix: '+' },
  { label: 'Communities Empowered', value: 85, suffix: '' },
];

const features = [
  { icon: ShieldCheck, title: 'Unmatched Integrity', desc: 'We prioritize transparency and ethical standards in everything we do.' },
  { icon: Zap, title: 'Strategic Velocity', desc: 'Our team delivers rapid results without compromising on quality or sustainability.' },
  { icon: Globe, title: 'Local Expertise', desc: 'Deep understanding of the Nigerian socio-economic landscape and local needs.' },
  { icon: Heart, title: 'Social Impact', desc: 'Focused on creating long-term value for the communities we serve.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase">Why Choose Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-8">
              A Track Record of <br />
              <span className="text-brand-gold">Commitment</span> and Results
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-xl glass"
                >
                  <p className="text-4xl font-display font-bold text-brand-gold mb-1">
                    {stat.value}{stat.suffix}
                  </p>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-50">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-white/60 leading-relaxed">
              Our unique approach combines international standard methodologies with deep-rooted local knowledge. We don't just consult; we partner with you to ensure success is shared and sustainable.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.15 }}
                className="p-8 rounded-xl glass flex flex-col gap-6"
              >
                <div className="w-12 h-12 bg-gold-gradient rounded-2xl flex items-center justify-center text-brand-black">
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
