import { motion } from 'framer-motion';
import { HiOutlineDevicePhoneMobile, HiOutlineServerStack, HiOutlineCircleStack, HiOutlineCloud } from 'react-icons/hi2';
import { GlassCard } from '../cards/GlassCard';

const NODES = [
  { icon: <HiOutlineDevicePhoneMobile />, label: 'Client (React)', x: 10 },
  { icon: <HiOutlineCloud />, label: 'Socket.IO Gateway', x: 37 },
  { icon: <HiOutlineServerStack />, label: 'Express API', x: 64 },
  { icon: <HiOutlineCircleStack />, label: 'PostgreSQL', x: 90 },
];

/** Small illustrative system diagram with an animated "packet" traveling along the pipeline. */
export function MiniArchitecture() {
  return (
    <GlassCard className="p-6">
      <h3 className="mb-8 text-sm font-semibold text-white">System Overview</h3>
      <div className="relative h-24">
        <div className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-border" />
        <motion.div
          className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent shadow-glow-accent"
          animate={{ left: ['10%', '90%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        {NODES.map((node) => (
          <div key={node.label} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${node.x}%` }}>
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg-card text-lg text-primary">
              {node.icon}
            </div>
            <div className="mt-2 w-24 text-[11px] text-zinc-500">{node.label}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
