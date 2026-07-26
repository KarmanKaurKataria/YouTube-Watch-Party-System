import { motion } from 'framer-motion';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { GradientButton } from '../buttons/GradientButton';

interface ErrorStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex h-full flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-3xl text-red-400">
        <HiOutlineExclamationTriangle />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-zinc-500">{description}</p>
      {onRetry && (
        <div className="mt-6">
          <GradientButton variant="ghost" onClick={onRetry}>
            Try Again
          </GradientButton>
        </div>
      )}
    </motion.div>
  );
}
