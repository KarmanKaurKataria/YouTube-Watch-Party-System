import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { AuthPageShell } from '../components/animations/AuthPageShell';
import { GradientButton } from '../components/buttons/GradientButton';
import { useAuthStore } from '../store/useAuthStore';
import { useRoomStore } from '../store/useRoomStore';
import { roomService } from '../services/roomService';

interface JoinRoomForm {
  roomCode: string;
  username: string;
}

export function JoinPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setUsername = useAuthStore((s) => s.setUsername);
  const setRoom = useRoomStore((s) => s.setRoom);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JoinRoomForm>({ defaultValues: { roomCode: searchParams.get('code') ?? '' } });

  async function onSubmit(data: JoinRoomForm) {
    setIsSubmitting(true);
    try {
      const room = await roomService.joinRoom(data.roomCode, data.username);
      setUsername(data.username);
      setRoom(room);
      toast.success(`Joined "${room.name}"`);
      navigate('/room');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Room not found');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthPageShell title="Join a Room" subtitle="Enter the room code your host shared with you">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Room Code</label>
          <input
            {...register('roomCode', { required: 'Room code is required', minLength: { value: 4, message: 'Room code looks too short' } })}
            placeholder="WATCH24"
            className="focus-ring w-full rounded-xl border border-border bg-bg-card px-4 py-3 text-center font-mono text-lg uppercase tracking-[0.3em] text-white placeholder:text-zinc-600"
            maxLength={8}
          />
          {errors.roomCode && <p className="mt-1.5 text-xs text-red-400">{errors.roomCode.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Your Username</label>
          <input
            {...register('username', { required: 'Username is required', minLength: { value: 2, message: 'At least 2 characters' } })}
            placeholder="Priya"
            className="focus-ring w-full rounded-xl border border-border bg-bg-card px-4 py-2.5 text-sm text-white placeholder:text-zinc-600"
          />
          {errors.username && <p className="mt-1.5 text-xs text-red-400">{errors.username.message}</p>}
        </div>

        <GradientButton type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            'Join Room'
          )}
        </GradientButton>
      </form>
    </AuthPageShell>
  );
}
