import { motion } from 'framer-motion';
import { formatClockTime } from '../../utils/formatTime';
import type { ChatMessage as ChatMessageType } from '../../types/chat';

export function ChatMessage({ message, isOwn }: { message: ChatMessageType; isOwn: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-2.5 ${isOwn ? 'flex-row-reverse' : ''}`}
    >
      <img src={message.avatarUrl} alt={message.username} className="h-8 w-8 flex-shrink-0 rounded-full border border-border" />
      <div className={`max-w-[75%] ${isOwn ? 'items-end text-right' : ''}`}>
        <div className={`flex items-baseline gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-xs font-medium text-zinc-300">{message.username}</span>
          <span className="text-[10px] text-zinc-600">{formatClockTime(message.timestamp)}</span>
        </div>
        <div
          className={`mt-1 inline-block rounded-2xl px-3.5 py-2 text-sm ${
            isOwn ? 'bg-gradient-primary text-white' : 'bg-bg-card text-zinc-200'
          }`}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}
