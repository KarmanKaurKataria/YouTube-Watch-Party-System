import { HiOutlineShieldCheck } from 'react-icons/hi2';
import { GiCrown } from 'react-icons/gi';
import { HiOutlineUser, HiOutlineEye } from 'react-icons/hi2';
import type { RoleType } from '../../types/user';
import { ROLE_LABELS, ROLE_COLORS } from '../../constants/roles';
import { cn } from '../../utils/cn';

const ROLE_ICONS: Record<RoleType, React.ReactNode> = {
  host: <GiCrown />,
  moderator: <HiOutlineShieldCheck />,
  participant: <HiOutlineUser />,
  viewer: <HiOutlineEye />,
};

interface RoleBadgeProps {
  role: RoleType;
  size?: 'sm' | 'md';
}

export function RoleBadge({ role, size = 'md' }: RoleBadgeProps) {
  const colors = ROLE_COLORS[role];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        colors.text,
        colors.bg,
        colors.border,
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
      )}
    >
      <span className="text-sm">{ROLE_ICONS[role]}</span>
      {ROLE_LABELS[role]}
    </span>
  );
}
