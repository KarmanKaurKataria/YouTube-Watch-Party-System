import { motion } from 'framer-motion';
import type { RoleType } from '../../types/user';
import { ROLE_LABELS } from '../../constants/roles';

export function PermissionBanner({ role, canControl }: { role: RoleType; canControl: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 flex items-center justify-between rounded-xl border border-border bg-bg-card/60 px-4 py-2.5 text-sm"
    >
      <span className="text-zinc-400">
        You are <span className="font-semibold text-white">{ROLE_LABELS[role]}</span>
      </span>
      {!canControl && <span className="text-xs text-amber-400">Only Host and Moderator can control playback.</span>}
    </motion.div>
  );
}
