import { motion } from 'motion/react';
import { Target, Eye, Award } from 'lucide-react';

const cards = [
  {
    title: 'Mission',
    text: 'To empower organizations and communities through strategic partnerships and innovative development solutions that foster growth and excellence.',
    icon: Target,
    color: 'from-brand-gold/20 to-brand-gold/5'
  },
  {
    title: 'Vision',
    text: 'To be the most trusted consulting partner in Nigeria, recognized for our commitment to sustainable community development and professional integrity.',
    icon: Eye,
    color: 'from-brand-orange/20 to-brand-orange/5'
  },
  {
    title: 'Goals',
    text: 'Deliver measurable impact through tailored consulting, project management, and business support services that exceed client expectations.',
    icon: Award,
    color: 'from-brand-gray/40 to-brand-gray/20'
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
              A Partner in <span className="text-brand-gold">Excellence</span> & <br />
              Sustainable <span className="text-brand-orange text-glow-gold">Growth</span>
            </h2>
            <p className="text-lg text-white/60 mb-12 leading-relaxed">
              Treasure Assured Nigeria Limited is a premier corporate consulting and community development firm dedicated to bridging the gap between organizational potential and community empowerment. With years of experience in the Nigerian landscape, we provide strategic insights that drive meaningful change.
            </p>
            
            <div className="space-y-4">
              {cards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`p-6 rounded-xl glass flex items-start gap-4 hover:border-brand-gold/40 transition-all group`}
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} text-brand-gold group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">{card.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{card.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden relative border border-white/10">
              <div className="absolute inset-0 bg-gold-gradient opacity-10 animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center p-12 bg-brand-gray/20">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gold-gradient rounded-full mx-auto mb-8 blur-[40px] opacity-20" />
                  <p className="text-brand-gold/60 font-display font-bold text-2xl uppercase tracking-[0.2em]">Assured Trust</p>
                </div>
              </div>
            </div>
            
            {/* Absolute floating cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass-gold p-6 rounded-3xl shadow-2xl"
            >
              <p className="text-4xl font-display font-bold text-brand-gold">15+</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Years Combined Experience</p>
            </motion.div>

            <motion.div
              animate={{ x: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl shadow-2xl"
            >
              <p className="text-3xl font-display font-bold">500+</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Projects Delivered</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
