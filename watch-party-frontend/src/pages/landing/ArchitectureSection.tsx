import { motion } from 'framer-motion';
import { HiOutlineDevicePhoneMobile, HiOutlineServerStack, HiOutlineCircleStack, HiOutlineCloud } from 'react-icons/hi2';
import { FadeIn } from '../../components/animations/FadeIn';
import { GlassCard } from '../../components/cards/GlassCard';

const LAYERS = [
  { icon: <HiOutlineDevicePhoneMobile />, title: 'Client', detail: 'React + TypeScript SPA, R3F visuals, Zustand state' },
  { icon: <HiOutlineCloud />, title: 'Realtime Gateway', detail: 'Socket.IO server broadcasting room events' },
  { icon: <HiOutlineServerStack />, title: 'API Layer', detail: 'Node.js + Express REST endpoints for rooms & auth' },
  { icon: <HiOutlineCircleStack />, title: 'Persistence', detail: 'PostgreSQL / SQLite storing rooms, users, history' },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">Architecture</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Four layers, one heartbeat
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            The frontend is fully decoupled and ready to plug into the Socket.IO + Express backend.
          </p>
        </FadeIn>

        <div className="relative grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
          {LAYERS.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <GlassCard hoverable className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-xl text-white shadow-glow">
                  {layer.icon}
                </div>
                <h3 className="font-semibold text-white">{layer.title}</h3>
                <p className="mt-2 text-sm text-zinc-500">{layer.detail}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
