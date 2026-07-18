// components/chat/message.tsx
import type { UIMessage } from "ai";
import { Bot, User } from "lucide-react";
import { Markdown } from "./markdown";
import { Reasoning } from "./reasoning";
import { ToolCall } from "./tool-call";

export function Message({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-emerald-500 text-white"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      {/* Content */}
      <div className={`max-w-[85%] ${isUser ? "text-right" : "text-left"}`}>
        {message.parts.map((part, i) => {
          // 1. Reasoning part
          if (part.type === "reasoning") {
            return (
              <Reasoning
                key={i}
                text={part.text}
                isStreaming={part.state === "streaming"}
              />
            );
          }

          // 2. Text part
          if (part.type === "text") {
            return (
              <div
                key={i}
                className={`inline-block rounded-2xl px-4 py-2.5 text-sm ${
                  isUser
                    ? "rounded-tr-sm bg-emerald-500 text-white"
                    : "rounded-tl-sm bg-muted text-foreground"
                }`}
              >
                {isUser ? part.text : <Markdown content={part.text} />}
              </div>
            );
          }

          // 3. File / image part
          if (part.type === "file" && part.mediaType?.startsWith("image/")) {
            return (
              <div
                key={i}
                className="my-2 overflow-hidden rounded-lg border border-border"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={part.url}
                  alt={part.filename || "attachment"}
                  className="max-h-64 w-auto object-contain"
                />
              </div>
            );
          }

          // 4. Tool call parts (type is "tool-{toolName}")
          if (part.type.startsWith("tool-")) {
            const toolName = part.type.replace("tool-", "");
            // @ts-expect-error — tool parts have state/input/output
            const { state, input, output } = part;
            return (
              <ToolCall
                key={i}
                toolName={toolName}
                state={state}
                input={input}
                output={output}
              />
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
