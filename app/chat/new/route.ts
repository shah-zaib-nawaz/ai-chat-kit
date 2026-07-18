// app/chat/new/route.ts
import { redirect } from "next/navigation";
import { createChat } from "@/lib/chat-store";

export async function GET() {
  const id = await createChat();
  redirect(`/chat/${id}`);
}
