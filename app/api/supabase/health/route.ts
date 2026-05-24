import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createClient();
    const { error } = await supabase.from("messages").select("id").limit(1);

    if (error) {
      return NextResponse.json(
        {
          connected: false,
          error: error.message,
          hint: "Run supabase/schema.sql in your Supabase SQL Editor first.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ connected: true });
  } catch (error) {
    return NextResponse.json(
      {
        connected: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
