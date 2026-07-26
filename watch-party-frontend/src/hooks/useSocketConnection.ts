import { useEffect } from 'react';
import { getSocket } from '../socket/socketClient';
import { useRoomStore } from '../store/useRoomStore';

/**
 * Wires the shared socket's lifecycle events into the room store so the
 * connection badge in the UI always reflects real transport state.
 * Currently the socket never actually connects (no backend yet) — this
 * hook is here so the moment a real server exists, the UI is already wired.
 */
export function useSocketConnection(shouldConnect: boolean) {
  const setConnectionStatus = useRoomStore((s) => s.setConnectionStatus);

  useEffect(() => {
    if (!shouldConnect) return;
    const socket = getSocket();

    const handleConnect = () => setConnectionStatus('connected');
    const handleDisconnect = () => setConnectionStatus('disconnected');
    const handleReconnectAttempt = () => setConnectionStatus('reconnecting');

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.io.on('reconnect_attempt', handleReconnectAttempt);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.io.off('reconnect_attempt', handleReconnectAttempt);
    };
  }, [shouldConnect, setConnectionStatus]);
}
