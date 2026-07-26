import { motion } from 'framer-motion';
import { GiCrown } from 'react-icons/gi';
import { HiOutlineShieldCheck, HiOutlineUser, HiOutlineEye } from 'react-icons/hi2';
import { GlassCard } from '../../components/cards/GlassCard';
import { RoleBadge } from '../../components/badges/RoleBadge';
import { useRoomStore } from '../../store/useRoomStore';
import type { RoleType } from '../../types/user';

const ROLE_INFO: { role: RoleType; icon: React.ReactNode; permissions: string[] }[] = [
  { role: 'host', icon: <GiCrown />, permissions: ['Full playback control', 'Assign/remove roles', 'Remove participants', 'Transfer host'] },
  { role: 'moderator', icon: <HiOutlineShieldCheck />, permissions: ['Play, pause, seek', 'Change video', 'Cannot manage roles'] },
  { role: 'participant', icon: <HiOutlineUser />, permissions: ['Watch and chat', 'React with emoji', 'No playback control'] },
  { role: 'viewer', icon: <HiOutlineEye />, permissions: ['Watch only', 'Read-only chat access'] },
];

export function RolesPage() {
  const room = useRoomStore((s) => s.room)!;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-xl font-semibold text-white">Roles</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        {ROLE_INFO.map((info, i) => (
          <motion.div key={info.role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <GlassCard className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <RoleBadge role={info.role} />
                <span className="text-lg text-zinc-500">{info.icon}</span>
              </div>
              <ul className="space-y-1.5">
                {info.permissions.map((p) => (
                  <li key={p} className="text-sm text-zinc-400">· {p}</li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <GlassCard className="p-5">
        <h2 className="mb-4 text-sm font-semibold text-white">Current Assignments</h2>
        <div className="space-y-3">
          {room.participants.map((p) => (
            <div key={p.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={p.avatarUrl} alt={p.username} className="h-8 w-8 rounded-full" />
                <span className="text-sm text-zinc-300">{p.username}</span>
              </div>
              <RoleBadge role={p.role} size="sm" />
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
