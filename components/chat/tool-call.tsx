// components/chat/tool-call.tsx
"use client";

import { Check, Loader2, Wrench } from "lucide-react";

export function ToolCall({
  toolName,
  state,
  input,
  output,
}: {
  toolName: string;
  state: string; // "input-streaming" | "input-available" | "output-available" | "output-error"
  input?: unknown;
  output?: unknown;
}) {
  const isDone = state === "output-available";
  const isError = state === "output-error";

  return (
    <div className="my-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs">
      {/* Header */}
      <div className="flex items-center gap-2 font-medium text-foreground">
        {isDone ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : isError ? (
          <Wrench className="h-3.5 w-3.5 text-red-500" />
        ) : (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
        )}
        <span>
          {isDone
            ? `Used ${toolName}`
            : isError
              ? `${toolName} failed`
              : `Running ${toolName}…`}
        </span>
      </div>

      {/* Input args */}
      {input != null && (
        <pre className="mt-2 overflow-x-auto rounded bg-background/60 p-2 text-[11px] text-muted-foreground">
          {JSON.stringify(input, null, 2)}
        </pre>
      )}

      {/* Output result */}
      {isDone && output != null && (
        <pre className="mt-1 overflow-x-auto rounded bg-background/60 p-2 text-[11px] text-emerald-600 dark:text-emerald-400">
          {JSON.stringify(output, null, 2)}
        </pre>
      )}
    </div>
  );
}
    