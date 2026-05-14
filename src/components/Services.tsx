import { motion } from 'motion/react';
import { Users, Briefcase, Handshake, LayoutList, Building2, ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'Community Development',
    desc: 'Empowering local communities through sustainable initiatives and social programs designed for long-term impact.',
    icon: Users,
  },
  {
    title: 'Organizational Consulting',
    desc: 'Strategic guidance for businesses to optimize operations, enhance productivity, and achieve corporate goals.',
    icon: Building2,
  },
  {
    title: 'Strategic Partnerships',
    desc: 'Bridges the gap between government, NGOs, and the private sector to create value-driven collaborations.',
    icon: Handshake,
  },
  {
    title: 'Project Management',
    desc: 'End-to-end management of complex projects, ensuring timely delivery and budget adherence.',
    icon: LayoutList,
  },
  {
    title: 'Business Support',
    desc: 'A comprehensive suite of support services to help startups and established businesses thrive in Nigeria.',
    icon: Briefcase,
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-gray/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold mt-4"
          >
            Innovative Solutions for <br />
            a <span className="text-brand-gold">Modern</span> Landscape
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-xl glass hover:border-brand-gold/40 transition-all cursor-default group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-brand-gold mb-8 group-hover:bg-brand-gold group-hover:text-black transition-colors">
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-4">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                {s.desc}
              </p>
              <div className="flex items-center gap-2 text-brand-gold text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
          
          {/* Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: services.length * 0.1 }}
            className="p-8 rounded-xl bg-gold-gradient flex flex-col justify-between text-brand-black"
          >
            <div>
              <h3 className="font-display font-bold text-3xl mb-4">Request a Proposal</h3>
              <p className="text-brand-black/70 text-sm leading-relaxed">
                Ready to take your organization or community to the next level? Our experts are here to help you chart the path.
              </p>
            </div>
            <a href="#contact" className="mt-8 px-6 py-3 bg-brand-black text-white rounded-full font-bold text-center hover:scale-105 transition-transform">
              Contact Team
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
