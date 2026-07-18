// lib/chat-store.ts
import { db } from "@/db"; // your Drizzle db connection from Task 2
import { chats, messages } from "@/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import type { UIMessage } from "ai";

// Create a new empty chat, return its id
export async function createChat(): Promise<string> {
  const [chat] = await db.insert(chats).values({}).returning();
  return chat.id;
}

// Load all messages for a chat (in order)
export async function loadChat(chatId: string): Promise<UIMessage[]> {
  const rows = await db
    .select()
    .from(messages)
    .where(eq(messages.chatId, chatId))
    .orderBy(asc(messages.createdAt));

  return rows.map((row) => ({
    id: row.id,
    role: row.role as UIMessage["role"],
    parts: row.parts as UIMessage["parts"],
  }));
}

// Save the full message list for a chat (replace strategy)
export async function saveChat(chatId: string, msgs: UIMessage[]) {
  // Clear old messages, then insert current ones
  await db.delete(messages).where(eq(messages.chatId, chatId));

  if (msgs.length > 0) {
    await db.insert(messages).values(
      msgs.map((m) => ({
        chatId,
        role: m.role,
        parts: m.parts,
      }))
    );
  }

  // Update the chat's title from the first user message + timestamp
  const firstUser = msgs.find((m) => m.role === "user");
  const title = firstUser
    ? getText(firstUser).slice(0, 50) || "New chat"
    : "New chat";

  await db
    .update(chats)
    .set({ title, updatedAt: new Date() })
    .where(eq(chats.id, chatId));
}

// List all chats for the sidebar (newest first)
export async function listChats() {
  return db.select().from(chats).orderBy(desc(chats.updatedAt));
}

// Helper: pull plain text out of a message's parts
function getText(msg: UIMessage): string {
  return msg.parts
    .filter((p) => p.type === "text")
    .map((p) => (p as { text: string }).text)
    .join(" ");
}
