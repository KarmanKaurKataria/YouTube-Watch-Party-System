import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

type ConflictingHandlers =
  | 'children'
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration';

interface GradientButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingHandlers> {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  disabledReason?: string;
}

const SIZE_CLASSES: Record<NonNullable<GradientButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-8 py-3.5 text-base gap-2.5',
};

export function GradientButton({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  disabledReason,
  className,
  disabled,
  ...props
}: GradientButtonProps) {
  const base = 'relative inline-flex items-center justify-center rounded-xl font-medium transition-all focus-ring disabled:cursor-not-allowed disabled:opacity-40 group';

  const variantClasses = {
    primary: 'bg-gradient-primary text-white shadow-glow hover:shadow-[0_0_55px_rgba(108,99,255,0.5)]',
    ghost: 'glass text-zinc-200 hover:border-primary/50 hover:text-white',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20',
  };

  const button = (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={cn(base, variantClasses[variant], SIZE_CLASSES[size], className)}
      disabled={disabled}
      title={disabled ? disabledReason : undefined}
      {...props}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </motion.button>
  );

  return button;
}
