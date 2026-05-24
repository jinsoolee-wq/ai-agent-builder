import { anthropic } from "@ai-sdk/anthropic";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getMessageText, saveMessage } from "@/lib/supabase/messages";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const latestUserMessage = [...messages]
    .reverse()
    .find((message) => message.role === "user");

  if (latestUserMessage) {
    const content = getMessageText(latestUserMessage);
    if (content) {
      await saveMessage("user", content);
    }
  }

  const result = streamText({
    model: anthropic("claude-sonnet-4-6"),
    system: "You are a helpful AI assistant.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse({
    onFinish: async ({ responseMessage }) => {
      const content = getMessageText(responseMessage);
      if (content) {
        await saveMessage("assistant", content);
      }
    },
  });
}
