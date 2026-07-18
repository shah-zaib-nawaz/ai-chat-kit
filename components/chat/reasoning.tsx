"use client";

import { useState } from "react";
import { Brain, ChevronDown } from "lucide-react";
import { Markdown } from "./markdown";

export function Reasoning({
  text,
  isStreaming,
}: {
  text: string;
  isStreaming: boolean;
}) {
  // Auto-open while streaming, let user collapse after
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-2 rounded-lg border border-border bg-muted/30">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
      >
        <Brain className="h-3.5 w-3.5" />
        <span>{isStreaming ? "Thinking…" : "Thought process"}</span>
        <ChevronDown
          className={`ml-auto h-3.5 w-3.5 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
          <Markdown content={text} />
        </div>
      )}
    </div>
  );
}
