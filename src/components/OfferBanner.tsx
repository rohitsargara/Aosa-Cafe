import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { useState } from 'react';

export default function OfferBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      className="bg-aosa-accent text-white py-2 px-4 relative z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-center items-center text-xs sm:text-sm font-medium tracking-wide">
        <p>
          <span className="font-bold">Reserve Now – Avoid Waiting.</span> Get 10% off on your first online reservation!
        </p>
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
