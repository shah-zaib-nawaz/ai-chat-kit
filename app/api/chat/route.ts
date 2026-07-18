// app/api/chat/route.ts
import { streamText, convertToModelMessages, tool, type UIMessage } from "ai";
import { chatModel } from "@/lib/models";
import { z } from "zod";
import { saveChat } from "@/lib/chat-store";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages, chatId }: { messages: UIMessage[]; chatId: string } = await req.json();

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: chatModel,
    system:
      "You are a helpful assistant. Use tools when relevant. Use markdown for formatting.",
    messages: modelMessages,
    providerOptions: {
      google: { thinkingConfig: { includeThoughts: true } },
    },
    // Example tool — demo of the tool-call UI
    tools: {
      getWeather: tool({
        description: "Get the current weather for a city",
        inputSchema: z.object({
          city: z.string().describe("The city name"),
        }),
        execute: async ({ city }) => {
          await new Promise((r) => setTimeout(r, 1000)); // simulate delay
          return {
            city,
            temperature: "24°C",
            condition: "Sunny",
          };
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse({
    sendReasoning: true,
    // Save the full conversation once streaming finishes
    onFinish: ({ messages: finalMessages }) => {
      if (chatId) {
        saveChat(chatId, finalMessages).catch(console.error);
      }
    },
  });
}