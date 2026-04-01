import { motion } from 'motion/react';
import { Coffee, Croissant, Moon, Camera } from 'lucide-react';

const experiences = [
  {
    icon: <Coffee className="w-8 h-8" />,
    title: "In-house Roasted Coffee",
    description: "Sourced globally, roasted locally for the perfect cup."
  },
  {
    icon: <Croissant className="w-8 h-8" />,
    title: "Artisan Bakery",
    description: "Freshly baked daily using traditional European methods."
  },
  {
    icon: <Moon className="w-8 h-8" />,
    title: "Late Night Café",
    description: "Open till 2AM. Your midnight craving destination."
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Instagram-worthy Ambience",
    description: "Minimalist luxury designed for your perfect aesthetic."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-aosa-charcoal mb-4">The AOSA Experience</h2>
          <p className="text-aosa-charcoal/60 uppercase tracking-widest text-sm">More than just a café</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-full bg-aosa-sand flex items-center justify-center text-aosa-coffee mb-6 transition-transform group-hover:scale-110 duration-500">
                {exp.icon}
              </div>
              <h3 className="text-xl font-serif text-aosa-charcoal mb-3">{exp.title}</h3>
              <p className="text-aosa-charcoal/70 font-light leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
