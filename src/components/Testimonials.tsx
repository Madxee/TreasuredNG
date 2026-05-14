import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Adeola Adeniyi',
    role: 'CEO, Fintech Solutions',
    text: 'Treasure Assured transformed our approach to community CSR. Their insights were invaluable and the delivery was flawless.',
    stars: 5,
  },
  {
    name: 'Samuel Okon',
    role: 'Co-founder, Green Abuja',
    text: 'A highly professional team that understands the local landscape. They helped us bridge critical gaps in our organizational structure.',
    stars: 5,
  },
  {
    name: 'Nneka Williams',
    role: 'Executive Director, Build-Up',
    text: 'The best project management consulting we have worked with. Their commitment to excellence is evident in every interaction.',
    stars: 5,
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-brand-gray/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase">Testimonials</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-8">Voices of Trust</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-12">
              Our clients are at the heart of everything we do. See what leaders across various industries have to say about our partnership.
            </p>
            <div className="flex gap-4">
              {testimonials.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActive(i)}
                  className={`w-12 h-1.5 rounded-full transition-all ${active === i ? 'bg-brand-gold' : 'bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
          </div>

          <div className="relative h-[350px]">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: i === active ? 1 : 0, 
                  x: i === active ? 0 : 50,
                  pointerEvents: i === active ? 'auto' : 'none'
                }}
                className="absolute inset-0 p-10 rounded-[3rem] glass border-white/10 flex flex-col justify-between"
              >
                <div className="relative">
                  <Quote className="text-brand-gold/20 w-16 h-16 absolute -top-10 -left-10" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.stars)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-medium leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-brand-gold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <p className="text-xs uppercase tracking-widest opacity-50">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
