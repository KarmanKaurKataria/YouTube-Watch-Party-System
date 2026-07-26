import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export function FeatureCard({ icon, title, description, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
    >
      <GlassCard hoverable className="group h-full p-7">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-2xl text-white shadow-glow transition-transform group-hover:scale-110">
          {icon}
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
      </GlassCard>
    </motion.div>
  );
}
