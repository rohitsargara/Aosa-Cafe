import { motion } from 'motion/react';
import { Coffee, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Coffee className={`w-6 h-6 ${isScrolled ? 'text-aosa-coffee' : 'text-white'}`} />
          <span className={`font-serif text-2xl tracking-wider font-semibold ${isScrolled ? 'text-aosa-coffee' : 'text-white'}`}>
            AOSA
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Menu', 'Experience', 'Ambience', 'Location'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm tracking-widest uppercase transition-colors hover:opacity-70 ${
                isScrolled ? 'text-aosa-charcoal' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="#reserve"
            className={`px-6 py-2 rounded-full text-sm uppercase tracking-widest transition-all ${
              isScrolled
                ? 'bg-aosa-coffee text-white hover:bg-aosa-charcoal'
                : 'bg-white text-aosa-coffee hover:bg-white/90'
            }`}
          >
            Reserve
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? 'text-aosa-coffee' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-aosa-coffee' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-lg py-6 px-6 flex flex-col gap-4 md:hidden"
        >
          {['Menu', 'Experience', 'Ambience', 'Location'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-aosa-charcoal text-lg font-serif"
            >
              {item}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-aosa-coffee text-white text-center py-3 rounded-full mt-4"
          >
            Reserve Table
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
