// src/components/LeadForm.tsx
"use client";

import { useState, FormEvent } from "react";

type LeadFormProps = {
  onSubmit: (data: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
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
      // Later we’ll POST this to /api/leads and store in Postgres.
      // For now we just pass the data up.
      onSubmit({ name, email, company, phone });
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
