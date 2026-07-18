// components/chat/markdown.tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./code-block";

export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none wraps-break-word">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Handle code: inline vs block
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const isBlock = match !== null;

            if (isBlock) {
              return (
                <CodeBlock
                  code={String(children).replace(/\n$/, "")}
                  language={match[1]}
                />
              );
            }

            // Inline code (single backticks)
            return (
              <code
                className="rounded bg-muted px-1.5 py-0.5 text-sm text-foreground"
                {...props}
              >
                {children}
              </code>
            );
          },
          // Links open in new tab
          a({ children, ...props }) {
            return (
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-500 underline underline-offset-2"
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
