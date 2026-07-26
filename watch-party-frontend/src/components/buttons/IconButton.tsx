import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

type ConflictingHandlers = 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingHandlers> {
  icon: ReactNode;
  label: string;
  active?: boolean;
}

export function IconButton({ icon, label, active, className, ...props }: IconButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={label}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-lg border border-border text-zinc-400 transition-colors focus-ring hover:border-primary/50 hover:text-white',
        active && 'border-primary/50 bg-primary/10 text-primary',
        className
      )}
      {...props}
    >
      {icon}
    </motion.button>
  );
}
