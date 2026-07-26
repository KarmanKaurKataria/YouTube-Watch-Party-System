import { ActivityPanel } from '../../components/dashboard/ActivityPanel';
import { useRoomStore } from '../../store/useRoomStore';

export function ActivityPage() {
  const activity = useRoomStore((s) => s.activity);
  return (
    <div className="mx-auto h-[75vh] max-w-2xl">
      <h1 className="mb-6 text-xl font-semibold text-white">Activity</h1>
      <div className="h-[calc(100%-2.5rem)]">
        <ActivityPanel events={activity} />
      </div>
    </div>
  );
}
