import { useMemo } from 'react';
import type { RoleType } from '../types/user';
import { ROLES_WITH_PLAYBACK_CONTROL, ROLES_WITH_MANAGEMENT_CONTROL } from '../constants/roles';

export function usePermissions(role: RoleType | undefined) {
  return useMemo(
    () => ({
      canControlPlayback: !!role && ROLES_WITH_PLAYBACK_CONTROL.includes(role),
      canManageRoles: !!role && ROLES_WITH_MANAGEMENT_CONTROL.includes(role),
    }),
    [role]
  );
}
