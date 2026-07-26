import { type HTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

type ConflictingHandlers = 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration';

interface GlassCardProps extends Omit<HTMLAttributes<HTMLDivElement>, ConflictingHandlers> {
  children: ReactNode;
  hoverable?: boolean;
}

export function GlassCard({ children, className, hoverable = false, ...props }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, borderColor: 'rgba(108,99,255,0.4)' } : undefined}
      className={cn('glass rounded-2xl shadow-card', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
