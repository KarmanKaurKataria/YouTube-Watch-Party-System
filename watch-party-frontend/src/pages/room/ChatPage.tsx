import { ChatPanel } from '../../components/chat/ChatPanel';

export function ChatPage() {
  return (
    <div className="mx-auto h-[75vh] max-w-3xl">
      <h1 className="mb-6 text-xl font-semibold text-white">Chat</h1>
      <div className="h-[calc(100%-2.5rem)]">
        <ChatPanel />
      </div>
    </div>
  );
}
