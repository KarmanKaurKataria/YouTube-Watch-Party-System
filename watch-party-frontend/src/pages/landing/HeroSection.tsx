import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HiArrowRight, HiOutlinePlay } from 'react-icons/hi2';
import { SceneCanvasLoader } from '../../components/three/SceneCanvasLoader';
import { GradientButton } from '../../components/buttons/GradientButton';
import { AnimatedBlobs } from '../../components/animations/AnimatedBlobs';

const HeroScene = lazy(() => import('../../components/three/HeroScene').then((m) => ({ default: m.HeroScene })));

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <AnimatedBlobs />
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <Suspense fallback={<SceneCanvasLoader />}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Real-time synced watching, built for teams
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Watch YouTube
            <br />
            <span className="text-gradient">together, in sync.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400"
          >
            Create a room, invite your friends, and watch any video frame-perfect
            together — with live chat, role-based controls, and sub-second sync
            powered by WebSockets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <GradientButton size="lg" icon={<HiArrowRight />} onClick={() => navigate('/create')}>
              Create a Room
            </GradientButton>
            <GradientButton size="lg" variant="ghost" icon={<HiOutlinePlay />} onClick={() => navigate('/join')}>
              Join a Room
            </GradientButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 flex items-center gap-8 text-sm text-zinc-500"
          >
            <div>
              <span className="text-gradient text-xl font-bold">&lt;100ms</span> sync latency
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <span className="text-gradient text-xl font-bold">4</span> role types
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <span className="text-gradient text-xl font-bold">∞</span> room size
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs text-zinc-500"
      >
        Scroll to explore ↓
      </motion.div>
    </section>
  );
}
