import { MiniArchitecture } from '../../components/dashboard/MiniArchitecture';
import { TECH_STACK } from '../../constants/techStack';
import { GlassCard } from '../../components/cards/GlassCard';

export function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-xl font-semibold text-white">Architecture</h1>
      <MiniArchitecture />

      <GlassCard className="mt-6 p-6">
        <h2 className="mb-4 text-sm font-semibold text-white">Stack Reference</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="rounded-lg border border-border bg-bg-card/60 px-3 py-2 text-sm text-zinc-300">
              {t.name}
              <div className="text-xs text-zinc-600">{t.category}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
