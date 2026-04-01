import { Instagram, Facebook, Twitter, Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-aosa-charcoal text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="w-8 h-8 text-aosa-accent" />
              <span className="font-serif text-3xl tracking-wider font-semibold">AOSA</span>
            </div>
            <p className="text-white/60 font-light max-w-sm leading-relaxed mb-8">
              Udaipur's premium bakehouse & roastery. Where every cup tells a story and every bite is a masterpiece.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-aosa-accent hover:border-aosa-accent transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-aosa-accent hover:border-aosa-accent transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-aosa-accent hover:border-aosa-accent transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-white/60 text-sm font-light">
              <li>Panchwati, Near UIT Circle</li>
              <li>Udaipur, Rajasthan 313001</li>
              <li className="pt-2">+91 98765 43210</li>
              <li>hello@aosacafe.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Hours</h4>
            <ul className="space-y-4 text-white/60 text-sm font-light">
              <li className="flex justify-between">
                <span>Monday - Sunday</span>
                <span className="text-white">9 AM - 2 AM</span>
              </li>
              <li className="pt-4 text-aosa-accent italic">
                Open late night for your cravings.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} AOSA Bakehouse & Roastery. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
