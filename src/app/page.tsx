// src/app/page.tsx
"use client";

import { useState } from "react";
import LeadForm from "@/components/LeadForm";
import ChatWindow from "@/components/ChatWindow";

export default function HomePage() {
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadData, setLeadData] = useState<{
    name: string;
    email: string;
    company?: string;
    phone?: string;
  } | null>(null);

  const handleLeadSubmit = (data: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
  }) => {
    setLeadData(data);
    setLeadSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-slate-900 rounded-2xl shadow-lg border border-slate-800 p-6 space-y-6">
        <h1 className="text-2xl font-semibold">
          Smart Funnel Assistant
        </h1>
        <p className="text-sm text-slate-300">
          Answer a few details to get started. Our AI assistant will
          then guide you, answer your questions, and either connect
          you to sales or support.
        </p>

        {!leadSubmitted && (
          <LeadForm onSubmit={handleLeadSubmit} />
        )}

        {leadSubmitted && leadData && (
          <ChatWindow lead={leadData} />
        )}
      </div>
    </main>
  );
}
