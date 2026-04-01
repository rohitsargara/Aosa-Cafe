import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar } from 'lucide-react';

export default function StickyReserve() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [0, 1]);
  const y = useTransform(scrollY, [0, 500], [50, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="fixed bottom-6 right-6 z-40 md:hidden pointer-events-none"
    >
      <a
        href="#reserve"
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-aosa-charcoal text-white rounded-full shadow-2xl hover:bg-aosa-coffee transition-colors"
      >
        <Calendar className="w-6 h-6" />
      </a>
    </motion.div>
  );
}
