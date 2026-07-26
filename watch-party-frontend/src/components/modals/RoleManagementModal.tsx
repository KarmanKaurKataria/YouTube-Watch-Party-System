import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { GiCrown } from 'react-icons/gi';
import { HiOutlineShieldCheck, HiOutlineUser, HiOutlineTrash } from 'react-icons/hi2';
import { Modal } from './Modal';
import type { User, RoleType } from '../../types/user';
import { getAvatarUrl } from '../../utils/avatar';

interface RoleManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onAssignRole: (userId: string, role: RoleType) => void;
  onTransferHost: (userId: string) => void;
  onRemove: (userId: string) => void;
}

const ROLE_ACTIONS: { role: RoleType; label: string; icon: React.ReactNode }[] = [
  { role: 'moderator', label: 'Assign Moderator', icon: <HiOutlineShieldCheck /> },
  { role: 'participant', label: 'Assign Participant', icon: <HiOutlineUser /> },
];

export function RoleManagementModal({ isOpen, onClose, user, onAssignRole, onTransferHost, onRemove }: RoleManagementModalProps) {
  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Manage Participant">
      <div className="mb-5 flex items-center gap-3 rounded-xl border border-border bg-bg-card/60 p-3">
        <img src={user.avatarUrl || getAvatarUrl(user.username)} alt={user.username} className="h-10 w-10 rounded-full" />
        <div>
          <div className="font-medium text-white">{user.username}</div>
          <div className="text-xs capitalize text-zinc-500">Currently {user.role}</div>
        </div>
      </div>

      <div className="space-y-2">
        {ROLE_ACTIONS.map((action) => (
          <motion.button
            key={action.role}
            whileHover={{ x: 4 }}
            onClick={() => {
              onAssignRole(user.id, action.role);
              toast.success(`${user.username} is now ${action.label.replace('Assign ', '')}`);
              onClose();
            }}
            className="flex w-full items-center gap-3 rounded-xl border border-border px-4 py-3 text-left text-sm text-zinc-300 transition-colors hover:border-primary/40 hover:bg-white/5"
          >
            <span className="text-lg text-primary">{action.icon}</span>
            {action.label}
          </motion.button>
        ))}

        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => {
            onTransferHost(user.id);
            toast.success(`Host transferred to ${user.username}`);
            onClose();
          }}
          className="flex w-full items-center gap-3 rounded-xl border border-role-host/30 bg-role-host/5 px-4 py-3 text-left text-sm text-role-host transition-colors hover:bg-role-host/10"
        >
          <GiCrown className="text-lg" />
          Transfer Host
        </motion.button>

        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => {
            onRemove(user.id);
            toast.success(`${user.username} was removed from the room`);
            onClose();
          }}
          className="flex w-full items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
        >
          <HiOutlineTrash className="text-lg" />
          Remove User
        </motion.button>
      </div>
    </Modal>
  );
}
