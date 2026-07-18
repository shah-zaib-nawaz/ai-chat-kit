// components/chat/message-list.tsx
"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "ai";
import { Message } from "./message";

export function MessageList({
  messages,
  isLoading,
}: {
  messages: UIMessage[];
  isLoading: boolean;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 space-y-4 overflow-y-auto p-4">
      {messages.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Ask me anything to get started.
        </p>
      )}

      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}

      {isLoading && (
        <p className="text-sm text-muted-foreground">Thinking…</p>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
