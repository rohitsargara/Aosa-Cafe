import { motion } from 'motion/react';

const images = [
  "https://picsum.photos/seed/cafe-interior/800/600",
  "https://picsum.photos/seed/cafe-outdoor/600/800",
  "https://picsum.photos/seed/cafe-details/600/800",
  "https://picsum.photos/seed/cafe-seating/800/600"
];

export default function Ambience() {
  return (
    <section id="ambience" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-aosa-charcoal mb-4">The Space</h2>
          <p className="text-aosa-charcoal/60 uppercase tracking-widest text-sm">Designed for connection</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img src={images[0]} alt="AOSA Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <img src={images[1]} alt="AOSA Outdoor" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-4 md:mt-24"
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <img src={images[2]} alt="AOSA Details" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img src={images[3]} alt="AOSA Seating" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
