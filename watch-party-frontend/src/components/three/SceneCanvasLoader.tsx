import { motion } from 'framer-motion';

/** Lightweight fallback shown while the R3F canvas + assets initialize. */
export function SceneCanvasLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        className="h-14 w-14 rounded-full border-2 border-primary/20 border-t-primary"
      />
    </div>
  );
}
