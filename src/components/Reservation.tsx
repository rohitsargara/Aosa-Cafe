import { motion } from 'motion/react';
import { Calendar, Clock, Users, MessageCircle } from 'lucide-react';

export default function Reservation() {
  return (
    <section id="reserve" className="py-24 bg-aosa-beige">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 bg-aosa-charcoal text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <img src="https://picsum.photos/seed/cafe-table/600/800" alt="Table" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-serif mb-4">Reserve Your Experience</h2>
                <p className="text-white/70 font-light mb-8">Secure your spot at Udaipur's finest bakehouse & roastery. Walk-ins welcome, reservations recommended.</p>
                
                <div className="space-y-4 text-sm text-white/80">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-aosa-accent" />
                    <span>Open Daily: 9 AM – 2 AM</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-aosa-accent" />
                    <span>Groups up to 12 people</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-aosa-charcoal/60 mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-aosa-charcoal/40" />
                    <input type="date" className="w-full pl-12 pr-4 py-3 bg-aosa-sand/50 rounded-xl outline-none focus:ring-2 focus:ring-aosa-accent/50 transition-all text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-aosa-charcoal/60 mb-2">Time</label>
                    <select className="w-full px-4 py-3 bg-aosa-sand/50 rounded-xl outline-none focus:ring-2 focus:ring-aosa-accent/50 transition-all text-sm appearance-none">
                      <option>10:00 AM</option>
                      <option>1:00 PM</option>
                      <option>7:00 PM</option>
                      <option>10:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-aosa-charcoal/60 mb-2">Guests</label>
                    <select className="w-full px-4 py-3 bg-aosa-sand/50 rounded-xl outline-none focus:ring-2 focus:ring-aosa-accent/50 transition-all text-sm appearance-none">
                      <option>2 People</option>
                      <option>4 People</option>
                      <option>6+ People</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-aosa-charcoal/60 mb-2">Contact</label>
                  <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-aosa-sand/50 rounded-xl outline-none focus:ring-2 focus:ring-aosa-accent/50 transition-all text-sm" />
                </div>

                <button className="w-full py-4 bg-aosa-coffee text-white rounded-xl text-sm uppercase tracking-widest hover:bg-aosa-charcoal transition-colors font-medium mt-4">
                  Book Your Table Instantly
                </button>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-aosa-charcoal/10"></div>
                  <span className="flex-shrink-0 mx-4 text-xs text-aosa-charcoal/40 uppercase tracking-widest">OR</span>
                  <div className="flex-grow border-t border-aosa-charcoal/10"></div>
                </div>

                <button className="w-full py-4 bg-[#25D366] text-white rounded-xl text-sm uppercase tracking-widest hover:bg-[#128C7E] transition-colors font-medium flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Book via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
