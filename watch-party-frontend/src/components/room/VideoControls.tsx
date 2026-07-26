import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPlay, HiPause, HiBackward, HiForward, HiOutlineFilm } from 'react-icons/hi2';
import { IconButton } from '../buttons/IconButton';
import { GradientButton } from '../buttons/GradientButton';
import { formatDuration } from '../../utils/formatTime';
import { PERMISSION_DENIED_MESSAGE } from '../../constants/roles';
import { cn } from '../../utils/cn';

interface VideoControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  canControl: boolean;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onChangeVideo: () => void;
}

export function VideoControls({
  isPlaying,
  currentTime,
  duration,
  canControl,
  onPlayPause,
  onSeek,
  onChangeVideo,
}: VideoControlsProps) {
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const progress = duration ? (currentTime / duration) * 100 : 0;

  function handleScrub(e: React.MouseEvent<HTMLDivElement>) {
    if (!canControl) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(Math.max(0, Math.min(duration, ratio * duration)));
  }

  return (
    <div className="mt-4 space-y-3" title={!canControl ? PERMISSION_DENIED_MESSAGE : undefined}>
      <div
        className={cn('group relative h-1.5 w-full cursor-pointer rounded-full bg-border', !canControl && 'cursor-not-allowed opacity-60')}
        onClick={handleScrub}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setHoverTime(((e.clientX - rect.left) / rect.width) * duration);
        }}
        onMouseLeave={() => setHoverTime(null)}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-primary"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute -top-1 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white opacity-0 shadow-glow transition-opacity group-hover:opacity-100"
          style={{ left: `${progress}%` }}
        />
        {hoverTime !== null && (
          <div
            className="pointer-events-none absolute -top-8 -translate-x-1/2 rounded bg-black px-2 py-1 text-[11px] text-white"
            style={{ left: `${(hoverTime / duration) * 100}%` }}
          >
            {formatDuration(hoverTime)}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="font-mono">{formatDuration(currentTime)}</span>
          <span>/</span>
          <span className="font-mono">{formatDuration(duration)}</span>
        </div>

        <div className="flex items-center gap-2">
          <IconButton icon={<HiBackward />} label="Rewind 10s" disabled={!canControl} onClick={() => onSeek(Math.max(0, currentTime - 10))} />
          <motion.button
            whileHover={canControl ? { scale: 1.08 } : undefined}
            whileTap={canControl ? { scale: 0.92 } : undefined}
            disabled={!canControl}
            onClick={onPlayPause}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary text-lg text-white shadow-glow disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isPlaying ? <HiPause /> : <HiPlay className="translate-x-0.5" />}
          </motion.button>
          <IconButton icon={<HiForward />} label="Forward 10s" disabled={!canControl} onClick={() => onSeek(Math.min(duration, currentTime + 10))} />
        </div>

        <GradientButton
          size="sm"
          variant="ghost"
          icon={<HiOutlineFilm />}
          disabled={!canControl}
          disabledReason={PERMISSION_DENIED_MESSAGE}
          onClick={onChangeVideo}
        >
          Change Video
        </GradientButton>
      </div>
    </div>
  );
}
