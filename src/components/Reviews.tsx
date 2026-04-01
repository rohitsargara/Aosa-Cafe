import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: "Best espresso in India. The attention to detail is unmatched.",
    author: "Rahul S.",
    badge: "Local Guide"
  },
  {
    text: "Beautiful upscale vibe. Perfect place to chill or work.",
    author: "Priya M.",
    badge: "Coffee Enthusiast"
  },
  {
    text: "The Tiramisu Tub is life-changing. A must-visit in Udaipur.",
    author: "Vikram K.",
    badge: "Food Blogger"
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-aosa-charcoal text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src="https://picsum.photos/seed/coffee-beans/1920/1080" alt="Texture" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif mb-4">Why People Love Us</h2>
          <div className="flex justify-center items-center gap-4 mt-6">
            <span className="px-4 py-1 rounded-full border border-white/20 text-xs uppercase tracking-widest">Highly Rated</span>
            <span className="px-4 py-1 rounded-full border border-white/20 text-xs uppercase tracking-widest">Top Café in Udaipur</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-dark p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-aosa-accent text-aosa-accent" />
                ))}
              </div>
              <p className="text-lg font-serif italic text-white/90 mb-8 leading-relaxed">"{review.text}"</p>
              <div>
                <p className="font-medium">{review.author}</p>
                <p className="text-xs text-white/50 uppercase tracking-widest mt-1">{review.badge}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
