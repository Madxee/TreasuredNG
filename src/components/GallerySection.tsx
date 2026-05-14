import { motion } from 'motion/react';

const items = [
  { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab', size: 'col-span-2 row-span-2' },
  { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c', size: 'col-span-1 row-span-1' },
  { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4', size: 'col-span-1 row-span-1' },
  { url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0', size: 'col-span-1 row-span-2' },
  { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0', size: 'col-span-1 row-span-1' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase">Showcase</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">Witness Our Impact</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 h-[600px] md:h-[800px]">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-[2rem] overflow-hidden group cursor-pointer ${item.size} border border-white/10`}
            >
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={`${item.url}?auto=format&fit=crop&q=80&w=800`} 
                alt="Impact" 
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <div className="text-center transform translate-y-10 group-hover:translate-y-0 transition-transform">
                  <p className="text-brand-gold font-display font-bold text-xl">Project Excellence</p>
                  <p className="text-xs uppercase tracking-widest opacity-80 mt-2">Nigeria Impact</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
