import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiOutlinePlayCircle, HiOutlineClipboard, HiOutlineShare, HiOutlineMoon, HiOutlineBell } from 'react-icons/hi2';
import { RoleBadge } from '../badges/RoleBadge';
import { StatusBadge } from '../badges/StatusBadge';
import { IconButton } from '../buttons/IconButton';
import { getAvatarUrl } from '../../utils/avatar';
import type { Room } from '../../types/room';
import type { RoleType } from '../../types/user';

interface DashboardNavbarProps {
  room: Room;
  username: string;
  role: RoleType;
}

export function DashboardNavbar({ room, username, role }: DashboardNavbarProps) {
  function copyRoomLink() {
    navigator.clipboard.writeText(`${window.location.origin}/join?code=${room.inviteCode}`);
    toast.success('Room link copied to clipboard');
  }

  return (
    <header className="glass sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-white">
          <HiOutlinePlayCircle />
        </div>
        <span className="hidden font-semibold sm:inline">WatchParty</span>
        <span className="mx-2 hidden h-5 w-px bg-border sm:inline" />
        <span className="hidden text-sm text-zinc-500 sm:inline">Room</span>
        <span className="rounded-md bg-bg-card px-2 py-1 font-mono text-xs text-zinc-300">{room.inviteCode}</span>
      </div>

      <div className="flex items-center gap-3">
        <StatusBadge status={room.connectionStatus} />

        <button
          onClick={copyRoomLink}
          className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-primary/50 hover:text-white md:flex"
        >
          <HiOutlineClipboard /> Copy Link
        </button>
        <IconButton icon={<HiOutlineShare />} label="Share room" className="hidden md:flex" />
        <IconButton icon={<HiOutlineMoon />} label="Toggle theme" className="hidden md:flex" />
        <IconButton icon={<HiOutlineBell />} label="Notifications" />

        <div className="mx-1 hidden h-8 w-px bg-border sm:block" />

        <motion.div whileHover={{ scale: 1.03 }} className="flex items-center gap-2">
          <img src={getAvatarUrl(username)} alt={username} className="h-8 w-8 rounded-full border border-border" />
          <div className="hidden text-left sm:block">
            <div className="text-xs font-medium leading-none text-white">{username}</div>
            <div className="mt-1">
              <RoleBadge role={role} size="sm" />
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
