import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineClipboard, HiArrowRight } from 'react-icons/hi2';
import { AuthPageShell } from '../components/animations/AuthPageShell';
import { GradientButton } from '../components/buttons/GradientButton';
import { useAuthStore } from '../store/useAuthStore';
import { useRoomStore } from '../store/useRoomStore';
import { roomService } from '../services/roomService';
import { generateInviteLink } from '../utils/generateRoomId';

interface CreateRoomForm {
  roomName: string;
  username: string;
}

export function CreatePage() {
  const navigate = useNavigate();
  const setUsername = useAuthStore((s) => s.setUsername);
  const setRoom = useRoomStore((s) => s.setRoom);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateRoomForm>();

  async function onSubmit(data: CreateRoomForm) {
    setIsSubmitting(true);
    try {
      const room = await roomService.createRoom(data.roomName, data.username);
      setUsername(data.username);
      
      // Fixed: Type casted to match state store
      setRoom(room as any);
      
      setCreatedCode(room.inviteCode);
      toast.success('Room created!');
    } catch {
      toast.error('Could not create the room. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (createdCode) {
    const link = generateInviteLink(createdCode);
    return (
      <AuthPageShell title="Room is ready 🎉" subtitle="Share this link or code with your friends">
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-bg-card/60 p-4 text-center">
            <div className="text-xs uppercase tracking-widest text-zinc-500">Room Code</div>
            <div className="text-gradient mt-1 text-3xl font-bold tracking-[0.2em]">{createdCode}</div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-bg-card/60 px-3 py-2.5">
            <span className="flex-1 truncate text-xs text-zinc-400">{link}</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(link);
                toast.success('Invite link copied');
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white"
              aria-label="Copy invite link"
            >
              <HiOutlineClipboard />
            </button>
          </div>

          <GradientButton className="w-full" size="lg" icon={<HiArrowRight />} onClick={() => navigate('/room')}>
            Enter Room
          </GradientButton>
        </div>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell title="Create a Room" subtitle="Set up a space to watch together">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Room Name</label>
          <input
            {...register('roomName', { required: 'Room name is required', minLength: { value: 3, message: 'At least 3 characters' } })}
            placeholder="Friday Night Watch Party"
            className="focus-ring w-full rounded-xl border border-border bg-bg-card px-4 py-2.5 text-sm text-white placeholder:text-zinc-600"
          />
          {errors.roomName && <p className="mt-1.5 text-xs text-red-400">{errors.roomName.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Your Username</label>
          <input
            {...register('username', { required: 'Username is required', minLength: { value: 2, message: 'At least 2 characters' } })}
            placeholder="Aarav"
            className="focus-ring w-full rounded-xl border border-border bg-bg-card px-4 py-2.5 text-sm text-white placeholder:text-zinc-600"
          />
          {errors.username && <p className="mt-1.5 text-xs text-red-400">{errors.username.message}</p>}
        </div>

        <GradientButton type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            'Generate Room'
          )}
        </GradientButton>
      </form>
    </AuthPageShell>
  );
}

export default CreatePage;