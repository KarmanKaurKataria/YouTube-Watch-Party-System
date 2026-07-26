import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { DashboardNavbar } from '../../components/layout/DashboardNavbar';
import { Sidebar } from '../../components/layout/Sidebar';
import { useRoomStore } from '../../store/useRoomStore';
import { useAuthStore } from '../../store/useAuthStore';
import { ErrorState } from '../../components/dashboard/ErrorState';

/**
 * Shell shared by every /room/* route: top navbar + sidebar + routed content.
 * Redirects to the landing flow if there's no active room in the store
 * (e.g. on a hard refresh where mocked state was never populated).
 */
export function RoomLayout() {
  const room = useRoomStore((s) => s.room);
  const username = useAuthStore((s) => s.username);
  const navigate = useNavigate();

  useEffect(() => {
    if (!room) {
      const timeout = setTimeout(() => navigate('/'), 2500);
      return () => clearTimeout(timeout);
    }
  }, [room, navigate]);

  if (!room) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <ErrorState
          title="Room Not Found"
          description="You haven't joined a room yet. Redirecting you home…"
          onRetry={() => navigate('/')}
        />
      </div>
    );
  }

  const currentUser = room.participants.find((p) => p.username === username) ?? room.participants[0];

  return (
    <div className="min-h-screen bg-bg text-white">
      <DashboardNavbar room={room} username={currentUser.username} role={currentUser.role} />
      <div className="flex">
        <Sidebar />
        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
