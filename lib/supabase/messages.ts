import type { UIMessage } from "ai";
import { createClient } from "@/lib/supabase/server";

export type DbMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export function getMessageText(message: UIMessage | DbMessage): string {
  if ("parts" in message) {
    return message.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("");
  }

  return message.content;
}

export async function getRecentMessages(limit = 50): Promise<DbMessage[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("id, role, content, created_at")
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function saveMessage(role: "user" | "assistant", content: string) {
  const supabase = createClient();
  const { error } = await supabase.from("messages").insert({ role, content });

  if (error) {
    throw error;
  }
}

export function dbMessagesToUiMessages(messages: DbMessage[]): UIMessage[] {
  return messages.map((message) => ({
    id: message.id,
    role: message.role,
    parts: [{ type: "text", text: message.content }],
  }));
}
