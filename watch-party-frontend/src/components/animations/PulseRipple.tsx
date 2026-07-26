import { motion, AnimatePresence } from 'framer-motion';

export function PulseRipple({ show, color = '#6C63FF' }: { show: boolean; color?: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span
          initial={{ scale: 0.6, opacity: 0.6 }}
          animate={{ scale: 2.4, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{ border: `2px solid ${color}` }}
        />
      )}
    </AnimatePresence>
  );
}
