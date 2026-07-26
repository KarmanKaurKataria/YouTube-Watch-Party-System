import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LiveBadge } from '../badges/LiveBadge';
import type { VideoState } from '../../types/room';

interface VideoPlayerProps {
  video: VideoState;
  showRipple: boolean;
}

/**
 * Embedded YouTube iframe wrapped in a premium animated frame.
 * The `showRipple` prop drives a brief sync-pulse overlay whenever a
 * play/pause/seek event arrives from the host, giving everyone visual
 * confirmation that they're in sync.
 */
export function VideoPlayer({ video, showRipple }: VideoPlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={frameRef}
        className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black shadow-card"
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-primary opacity-20 blur-2xl" />
        <iframe
          className="relative z-10 h-full w-full"
          src={`https://www.youtube.com/embed/${video.videoId}?enablejsapi=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
          {video.isPlaying && <LiveBadge />}
        </div>

        <AnimatePresence>
          {showRipple && (
            <motion.div
              initial={{ opacity: 0.6, scale: 0.85 }}
              animate={{ opacity: 0, scale: 1.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute inset-0 z-30 rounded-2xl border-4 border-accent"
            />
          )}
        </AnimatePresence>

        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="pointer-events-none absolute inset-0 z-0 rounded-2xl ring-1 ring-primary/30"
        />
      </div>

      <div className="mt-4">
        <h2 className="truncate text-lg font-semibold text-white">{video.title}</h2>
      </div>
    </div>
  );
}
