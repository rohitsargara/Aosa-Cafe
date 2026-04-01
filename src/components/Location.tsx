import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-aosa-charcoal mb-6">Find Us</h2>
            <p className="text-aosa-charcoal/70 font-light text-lg mb-8 max-w-md leading-relaxed">
              Nestled in the heart of Udaipur, AOSA is your sanctuary for exceptional coffee and artisanal bakes.
            </p>

            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-aosa-sand flex items-center justify-center text-aosa-coffee shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-medium text-aosa-charcoal mb-1">Address</h4>
                <p className="text-aosa-charcoal/60 text-sm leading-relaxed">
                  Panchwati, Near UIT Circle<br />
                  Udaipur, Rajasthan 313001
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 px-8 py-4 bg-aosa-charcoal text-white rounded-full text-sm uppercase tracking-widest hover:bg-aosa-coffee transition-colors group">
              <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              Get Directions
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg border border-aosa-charcoal/5"
          >
            {/* Placeholder for actual Google Maps embed */}
            <div className="w-full h-full bg-aosa-sand relative flex items-center justify-center">
              <img src="https://picsum.photos/seed/map/800/600?blur=2" alt="Map" className="absolute inset-0 w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
              <div className="relative z-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 bg-aosa-accent rounded-full flex items-center justify-center text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-serif font-medium text-aosa-charcoal">AOSA</p>
                  <p className="text-xs text-aosa-charcoal/60">Bakehouse & Roastery</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
