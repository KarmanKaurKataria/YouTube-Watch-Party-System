import { StatCard } from '../../components/cards/StatCard';
import { FadeIn } from '../../components/animations/FadeIn';

const STATS = [
  { value: '<100ms', label: 'Average sync latency' },
  { value: '99.9%', label: 'Uptime target' },
  { value: '4', label: 'Configurable roles' },
  { value: '0', label: 'Setup steps to join' },
];

export function StatsSection() {
  return (
    <section id="demo" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="glass grid grid-cols-2 gap-10 rounded-3xl p-10 shadow-card sm:grid-cols-4 sm:p-14">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
