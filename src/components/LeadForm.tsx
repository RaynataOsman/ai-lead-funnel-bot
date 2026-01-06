// src/components/LeadForm.tsx
"use client";

import { useState, FormEvent } from "react";

type LeadFormProps = {
  onSubmit: (data: {
    id?: string;
    name: string;
    email: string;
    company?: string;
    phone?: string;
    source?: string;
    campaign?: string;
  }) => void;
};

export default function LeadForm({ onSubmit }: LeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email) {
      setError("Name and email are required.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name,
        email,
        company: company || undefined,
        phone: phone || undefined,
        source: "linkedin", // later we can make this dynamic
        campaign: undefined,
      };

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to save lead");
      }

      const data = await res.json();
      const savedLead = data.lead ?? payload;

      onSubmit(savedLead);
        } catch (err: unknown) {
      console.error(err);

      let message = "Something went wrong. Please try again.";
      if (err instanceof Error && err.message) {
        message = err.message;
      }

      setError(message);
    } finally {

      setIsSubmitting(false);
    }
  };

  // 👇 THIS RETURN IS WHAT MAKES IT A JSX COMPONENT
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-slate-800/60 border border-slate-700 rounded-xl p-4"
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-300">Name *</label>
          <input
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-emerald-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-300">Email *</label>
          <input
            type="email"
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-emerald-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-300">Company</label>
          <input
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-emerald-500"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company name"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-300">Phone</label>
          <input
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-emerald-500"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+27..."
          />
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Start chat"}
      </button>
    </form>
  );
}
