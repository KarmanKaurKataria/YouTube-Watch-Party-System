import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiOutlinePlayCircle } from 'react-icons/hi2';
import { AnimatedBlobs } from './AnimatedBlobs';

export function AuthPageShell({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-6">
      <AnimatedBlobs />
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <button
        onClick={() => navigate('/')}
        className="focus-ring absolute left-6 top-6 z-10 flex items-center gap-2 text-sm text-zinc-500 hover:text-white"
      >
        <HiArrowLeft /> Back home
      </button>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="glass relative z-10 w-full max-w-md rounded-2xl border border-border p-8 shadow-card"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-2xl text-white shadow-glow">
            <HiOutlinePlayCircle />
          </div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>
        </div>
        {children}
      </motion.div>
    </div>
  );
}
