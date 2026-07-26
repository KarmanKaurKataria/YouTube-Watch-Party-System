import { HiOutlineBoltSlash, HiOutlineUserGroup, HiOutlineChatBubbleLeftRight, HiOutlineShieldCheck, HiOutlineSignal, HiOutlineSparkles } from 'react-icons/hi2';
import { FeatureCard } from '../../components/cards/FeatureCard';
import { FadeIn } from '../../components/animations/FadeIn';

const FEATURES = [
  {
    icon: <HiOutlineBoltSlash />,
    title: 'Real-time Sync',
    description: 'Every play, pause, and seek is broadcast instantly over WebSockets so everyone stays frame-accurate.',
  },
  {
    icon: <HiOutlineSignal />,
    title: 'WebSocket Backbone',
    description: 'A persistent Socket.IO connection keeps latency low and reconnects gracefully if the network drops.',
  },
  {
    icon: <HiOutlineShieldCheck />,
    title: 'Role Management',
    description: 'Host, Moderator, Participant, and Viewer roles give you fine-grained control over who can drive.',
  },
  {
    icon: <HiOutlineUserGroup />,
    title: 'Watch Together',
    description: 'Unlimited participants per room with live avatars, presence indicators, and speaking animations.',
  },
  {
    icon: <HiOutlineChatBubbleLeftRight />,
    title: 'Live Chat',
    description: 'A Discord-style chat panel with typing indicators, emoji reactions, and unread badges.',
  },
  {
    icon: <HiOutlineSparkles />,
    title: 'Polished Experience',
    description: 'Glassmorphism, motion, and a 3D-driven landing experience make every interaction feel premium.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">Features</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Everything a watch party needs
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Built from the ground up for real-time collaboration, not bolted on as an afterthought.
          </p>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
