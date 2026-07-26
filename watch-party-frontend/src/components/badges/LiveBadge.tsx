import { motion } from 'framer-motion';

export function LiveBadge() {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-[11px] font-semibold text-red-400">
      <motion.span
        className="h-1.5 w-1.5 rounded-full bg-red-400"
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
      LIVE
    </div>
  );
}
