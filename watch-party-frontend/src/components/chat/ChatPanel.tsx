import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { useChatStore } from '../../store/useChatStore';
import { useAuthStore } from '../../store/useAuthStore';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { GlassCard } from '../cards/GlassCard';
import { getAvatarUrl } from '../../utils/avatar';

export function ChatPanel() {
  const messages = useChatStore((s) => s.messages);
  const isTyping = useChatStore((s) => s.isTyping);
  const addMessage = useChatStore((s) => s.addMessage);
  const username = useAuthStore((s) => s.username) || 'You';
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  function handleSend(content: string) {
    addMessage({ userId: 'self', username, avatarUrl: getAvatarUrl(username), content });
  }

  return (
    <GlassCard className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3.5 text-sm font-semibold text-white">
        <HiOutlineChatBubbleLeftRight />
        Room Chat
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} isOwn={msg.userId === 'self'} />
          ))}
        </AnimatePresence>

        {isTyping.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 pl-10 text-xs text-zinc-500">
            <span>{isTyping.join(', ')} typing</span>
            <span className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1 w-1 rounded-full bg-zinc-500"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </span>
          </motion.div>
        )}
      </div>

      <ChatInput onSend={handleSend} />
    </GlassCard>
  );
}
