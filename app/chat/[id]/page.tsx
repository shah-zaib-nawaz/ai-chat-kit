// app/chat/[id]/page.tsx
import { Chat } from "@/components/chat/chat";
import { loadChat } from "@/lib/chat-store";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const initialMessages = await loadChat(id); // load saved history

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Chat chatId={id} initialMessages={initialMessages} />
    </main>
  );
}
