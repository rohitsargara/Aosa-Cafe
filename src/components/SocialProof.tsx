import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function SocialProof() {
  return (
    <div className="bg-aosa-charcoal text-white py-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-12 text-sm">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-aosa-accent text-aosa-accent" />
            ))}
          </div>
          <span className="tracking-wide text-white/80">4.7+ Rated by 3000+ Customers</span>
        </motion.div>
        
        <div className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="tracking-wide text-white/80 uppercase text-xs"
        >
          One of Udaipur's most loved cafés
        </motion.div>
      </div>
    </div>
  );
}
