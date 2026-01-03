// src/app/api/chat/route.ts
import { NextRequest, NextResponse } from "next/server";

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(req: NextRequest) {
  try {
    const { lead, messages } = (await req.json()) as {
      lead: { name: string; email: string; company?: string; phone?: string };
      messages: Message[];
    };

    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    const reply = lastUserMessage
      ? `Thanks, ${lead.name}. You said: "${lastUserMessage.content}". I’m not yet connected to our full AI brain, but soon I’ll be able to qualify you as a lead and route you to sales or support automatically.`
      : `Hi ${lead.name}, how can I help you today?`;

    return NextResponse.json({ reply });
  } catch (err) {
    console.error(err);
    return new NextResponse("Invalid request", { status: 400 });
  }
}
