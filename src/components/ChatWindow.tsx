// src/components/ChatWindow.tsx
"use client";

import { useState, useEffect, FormEvent } from "react";

type Lead = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
};

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

type ChatWindowProps = {
  lead: Lead;
};

export default function ChatWindow({ lead }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Seed the chat with a personalized greeting using lead info
  useEffect(() => {
    const greeting: Message = {
      role: "assistant",
      content: `Hi ${lead.name}, I’m your AI assistant. I’ll help you understand our offering, answer your questions, and either connect you to our sales team or to support, depending on your needs. You can “check out” or finish at any time.`,
    };
    setMessages([greeting]);
  }, [lead.name]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newUserMessage: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, newUserMessage];
    setMessages(newMessages);
    setInput("");
    setIsSending(true);

    try {
      // Later we will call /api/chat which will:
      // - use GPT-OSS-120B on Groq
      // - use your RAG memory in Postgres
      // For now, we call a placeholder endpoint.
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead,
          messages: newMessages,
        }),
      });

      if (!res.ok) {
        throw new Error("Chat API error");
      }

      const data = await res.json();
      const assistantMessage: Message = {
        role: "assistant",
        content: data.reply ?? "Sorry, I couldn’t process that yet.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I’m having trouble responding right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="h-72 overflow-y-auto rounded-xl border border-slate-700 bg-slate-900/70 p-3 space-y-2 text-sm">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-lg px-3 py-2 ${
              m.role === "assistant"
                ? "bg-slate-800 text-slate-50"
                : "bg-emerald-500/90 text-slate-950 ml-auto"
            }`}
          >
            {m.content}
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-slate-400 text-xs">
            Starting chat...
          </p>
        )}
      </div>

      <form
        onSubmit={handleSend}
        className="flex gap-2"
      >
        <input
          className="flex-1 rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-emerald-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about our product, pricing, or support..."
        />
        <button
          type="submit"
          disabled={isSending}
          className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
