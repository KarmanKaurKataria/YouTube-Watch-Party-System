import { motion } from 'framer-motion';

interface StatCardProps {
  value: string;
  label: string;
  index?: number;
}

export function StatCard({ value, label, index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">{value}</div>
      <div className="mt-2 text-sm text-zinc-500">{label}</div>
    </motion.div>
  );
}
