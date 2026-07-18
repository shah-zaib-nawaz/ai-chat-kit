// components/chat/chat.tsx
"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { UIMessage } from "ai";
import { MessageList } from "./message-list";
import { ChatInput } from "./chat-input";
import { RotateCcw } from "lucide-react";
import type { Attachment } from "./chat-input";

export function Chat({
  chatId,
  initialMessages = [],
}: {
  chatId?: string;
  initialMessages?: UIMessage[];
}) {
  const { messages, sendMessage, regenerate, status } = useChat({
    messages: initialMessages, // load saved history
    // Send chatId along with every request so backend can save
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { chatId },
    }),
  });

  const isLoading = status === "streaming" || status === "submitted";

  return (
    <div className="mx-auto flex h-150 w-full max-w-2xl flex-col rounded-2xl border border-border bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-sm font-medium text-foreground">
            AI Assistant
          </span>
        </div>

        {/* Regenerate last response */}
        {messages.length > 0 && !isLoading && (
          <button
            onClick={() => regenerate()}
            className="flex items-center gap-1 text-xs text-muted-foreground transition hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Regenerate
          </button>
        )}
      </div>

      <MessageList messages={messages} isLoading={isLoading} />

      <ChatInput
        disabled={isLoading}
        onSend={(text, files: Attachment[]) => {
          sendMessage({
            text,
            // Convert attachments to AI SDK file parts
            files: files.map((f) => ({
              type: "file" as const,
              mediaType: f.type,
              url: f.url,
              filename: f.name,
            })),
          });
        }}
      />
    </div>
  );
}
