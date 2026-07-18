// app/page.tsx
import Link from "next/link";
import { MessageSquarePlus } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <div className="space-y-6 max-w-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          <MessageSquarePlus className="h-8 w-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            AI Chat Kit
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome! Start a new persistent conversation. Your history will be saved securely via Neon and Drizzle.
          </p>
        </div>

        <Link
          href="/chat/new"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-6 font-medium text-white transition hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Start New Chat
        </Link>
      </div>
    </main>
  );
}