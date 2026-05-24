import { Chat } from "@/components/chat";
import {
  dbMessagesToUiMessages,
  getRecentMessages,
} from "@/lib/supabase/messages";
import type { UIMessage } from "ai";

export default async function Home() {
  let initialMessages: UIMessage[] = [];
  let supabaseConnected = false;

  try {
    initialMessages = dbMessagesToUiMessages(await getRecentMessages());
    supabaseConnected = true;
  } catch {
    supabaseConnected = false;
  }

  return (
    <div className="bg-background min-h-screen">
      <header className="border-b px-4 py-4">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-lg font-semibold">AI Agent Builder</h1>
          <p className="text-muted-foreground text-sm">
            Chat with Claude powered by Anthropic
          </p>
          {!supabaseConnected && (
            <p className="text-destructive mt-2 text-xs">
              Supabase not connected yet — run the SQL in supabase/schema.sql
            </p>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-2xl">
        <Chat initialMessages={initialMessages} />
      </main>
    </div>
  );
}
