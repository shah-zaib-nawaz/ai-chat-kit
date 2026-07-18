// components/chat/chat-input.tsx
"use client";

import { useRef, useState } from "react";
import { Paperclip, Send, X } from "lucide-react";
import { fileToDataURL, isValidFile } from "@/lib/file-utils";

export type Attachment = { name: string; url: string; type: string };

export function ChatInput({
  onSend,
  disabled,
}: {
  onSend: (text: string, files: Attachment[]) => void;
  disabled: boolean;
}) {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<Attachment[]>([]);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize the textarea as the user types
  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 150) + "px";
  }

  async function handleFiles(list: FileList | null) {
    if (!list) return;
    setError("");
    const next: Attachment[] = [];
    for (const file of Array.from(list)) {
      const check = isValidFile(file);
      if (!check.ok) {
        setError(check.error!);
        continue;
      }
      const url = await fileToDataURL(file);
      next.push({ name: file.name, url, type: file.type });
    }
    setFiles((prev) => [...prev, ...next]);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function submit() {
    const text = input.trim();
    if ((!text && files.length === 0) || disabled) return;
    onSend(text, files);
    setInput("");
    setFiles([]);
    if (textRef.current) textRef.current.style.height = "auto";
  }

  // Enter = send, Shift+Enter = new line
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <div className="border-t border-border p-3">
      {/* Error message */}
      {error && <p className="mb-2 text-xs text-red-500">{error}</p>}

      {/* File previews */}
      {files.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {files.map((file, i) => (
            <div
              key={i}
              className="relative h-16 w-16 overflow-hidden rounded-lg border border-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={file.url}
                alt={file.name}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => removeFile(i)}
                className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/60 text-white"
                aria-label="Remove file"
              >
                <X className="h-2.5 w-2.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex items-end gap-2">
        {/* Attach button */}
        <button
          onClick={() => fileRef.current?.click()}
          disabled={disabled}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:text-foreground disabled:opacity-50"
          aria-label="Attach file"
        >
          <Paperclip className="h-4 w-4" />
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />

        {/* Textarea */}
        <textarea
          ref={textRef}
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Type a message… (Shift+Enter for new line)"
          rows={1}
          disabled={disabled}
          className="flex-1 resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-emerald-500 disabled:opacity-50"
        />

        {/* Send button */}
        <button
          onClick={submit}
          disabled={disabled || (!input.trim() && files.length === 0)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white transition hover:bg-emerald-600 disabled:opacity-50"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
