import { useState } from 'react';
import { HiOutlineFaceSmile, HiOutlinePaperAirplane } from 'react-icons/hi2';
import { motion } from 'framer-motion';

const QUICK_EMOJIS = ['😀', '😂', '🔥', '❤️', '👍', '🎉', '😮', '👀'];

interface ChatInputProps {
  onSend: (content: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
  const [value, setValue] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit} className="relative border-t border-border p-3">
      {showEmoji && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute bottom-16 left-3 flex gap-1 rounded-xl border border-border p-2"
        >
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              className="rounded-lg p-1.5 text-lg hover:bg-white/10"
              onClick={() => {
                setValue((v) => v + emoji);
                setShowEmoji(false);
              }}
            >
              {emoji}
            </button>
          ))}
        </motion.div>
      )}

      <div className="flex items-center gap-2 rounded-xl border border-border bg-bg-card px-3 py-2">
        <button
          type="button"
          onClick={() => setShowEmoji((v) => !v)}
          className="text-lg text-zinc-500 hover:text-white"
          aria-label="Open emoji picker"
        >
          <HiOutlineFaceSmile />
        </button>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Send a message…"
          className="focus-ring flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          type="submit"
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-white"
          aria-label="Send message"
        >
          <HiOutlinePaperAirplane className="text-sm" />
        </motion.button>
      </div>
    </form>
  );
}
