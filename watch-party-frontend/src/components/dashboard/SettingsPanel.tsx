import { motion } from 'framer-motion';
import { HiOutlineMoon, HiOutlineBell, HiOutlineSparkles, HiOutlineFilm, HiOutlineCommandLine } from 'react-icons/hi2';
import { useUIStore } from '../../store/useUIStore';
import { GlassCard } from '../cards/GlassCard';

function Toggle({ enabled, onChange, label }: { enabled: boolean; onChange: () => void; label: string }) {
  return (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors focus-ring ${enabled ? 'bg-gradient-primary' : 'bg-border'}`}
    >
      <motion.span
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
      />
    </button>
  );
}

export function SettingsPanel() {
  const { animationsEnabled, notificationsEnabled, videoQuality, setAnimationsEnabled, setNotificationsEnabled, setVideoQuality } = useUIStore();

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <GlassCard className="divide-y divide-border p-2">
        <SettingRow icon={<HiOutlineMoon />} label="Theme" description="Dark mode is the only theme, tuned for late-night watch parties.">
          <span className="text-xs text-zinc-500">Dark</span>
        </SettingRow>

        <SettingRow icon={<HiOutlineBell />} label="Notifications" description="Get notified about joins, role changes, and messages.">
          <Toggle enabled={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} label="Notifications" />
        </SettingRow>

        <SettingRow icon={<HiOutlineSparkles />} label="Animations" description="Disable motion effects for a calmer, faster UI.">
          <Toggle enabled={animationsEnabled} onChange={() => setAnimationsEnabled(!animationsEnabled)} label="Animations" />
        </SettingRow>

        <SettingRow icon={<HiOutlineFilm />} label="Playback Quality" description="Applies to your own stream rendering.">
          <select
            value={videoQuality}
            onChange={(e) => setVideoQuality(e.target.value as any)}
            className="focus-ring rounded-lg border border-border bg-bg-card px-3 py-1.5 text-xs text-white"
          >
            <option value="auto">Auto</option>
            <option value="1080p">1080p</option>
            <option value="720p">720p</option>
            <option value="480p">480p</option>
          </select>
        </SettingRow>

        <SettingRow icon={<HiOutlineCommandLine />} label="Keyboard Shortcuts" description="Space to play/pause, ← → to seek, M to mute.">
          <span className="text-xs text-zinc-500">View all</span>
        </SettingRow>
      </GlassCard>
    </div>
  );
}

function SettingRow({ icon, label, description, children }: { icon: React.ReactNode; label: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 text-lg text-primary">{icon}</span>
        <div>
          <div className="text-sm font-medium text-white">{label}</div>
          <div className="mt-0.5 text-xs text-zinc-500">{description}</div>
        </div>
      </div>
      {children}
    </div>
  );
}
