import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const menuItems = [
  {
    category: "Signature Coffee",
    title: "Salted Caramel Popcorn Frappe",
    image: "https://picsum.photos/seed/frappe/600/800",
    tag: "Bestseller"
  },
  {
    category: "Artisan Bakery",
    title: "Tiramisu Tub",
    image: "https://picsum.photos/seed/tiramisu/600/800",
    tag: "Must Try"
  },
  {
    category: "Seasonal Special",
    title: "Gingerbread Mocha",
    image: "https://picsum.photos/seed/mocha/600/800",
    tag: "Limited"
  }
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-24 bg-aosa-sand">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-aosa-charcoal mb-4">Menu Highlights</h2>
            <p className="text-aosa-charcoal/60 uppercase tracking-widest text-sm">Crafted with passion</p>
          </motion.div>
          
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            href="#full-menu"
            className="group flex items-center gap-2 text-aosa-coffee font-medium uppercase tracking-widest text-sm hover:text-aosa-accent transition-colors"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-medium uppercase tracking-wider text-aosa-charcoal">
                {item.tag}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                <p className="text-white/70 uppercase tracking-widest text-xs mb-2">{item.category}</p>
                <h3 className="text-2xl font-serif text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
