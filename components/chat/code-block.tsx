// components/chat/code-block.tsx
"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { codeToHtml } from "shiki";

export function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [html, setHtml] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // Syntax highlight the code with Shiki
  useEffect(() => {
    let active = true;
    codeToHtml(code, {
      lang: language || "text",
      theme: "github-dark",
    })
      .then((result) => {
        if (active) setHtml(result);
      })
      .catch(() => {
        // Fallback if language is unknown
        if (active) setHtml(`<pre><code>${code}</code></pre>`);
      });
    return () => {
      active = false;
    };
  }, [code, language]);

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="group relative my-3 overflow-hidden rounded-lg border border-border">
      {/* Header with language + copy button */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-3 py-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          {language || "code"}
        </span>
        <button
          onClick={copy}
          className="flex items-center gap-1 text-xs text-muted-foreground transition hover:text-foreground"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </div>

      {/* Highlighted code */}
      <div
        className="overflow-x-auto p-3 text-sm [&_pre]:bg-transparent"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
