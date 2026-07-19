"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";

const BUDGETS = ["< $25k", "$25k–75k", "$75k–150k", "$150k+"];
const SERVICES = ["Brand Film", "Commercial", "Photography", "CGI", "AI Content", "Social", "Other"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState<string[]>([]);
  const [budget, setBudget] = useState("");

  const toggle = (s: string) =>
    setService((cur) =>
      cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]
    );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true); // wire to your API / email service here
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass flex min-h-[420px] flex-col items-center justify-center rounded-3xl p-12 text-center"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full bg-grade text-ink-950">
          <FiCheck className="text-2xl" />
        </span>
        <h3 className="display mt-8 text-4xl">MESSAGE RECEIVED</h3>
        <p className="mt-3 max-w-sm text-muted">
          Thanks — we&apos;ll be in touch within one business day. In the
          meantime, go watch something beautiful.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" placeholder="Jane Director" required />
        <Field label="Email" name="email" type="email" placeholder="jane@brand.com" required />
        <Field label="Company" name="company" placeholder="Brand Co." />
        <Field label="Phone" name="phone" placeholder="Optional" />
      </div>

      <div>
        <p className="eyebrow mb-4">What do you need? (select any)</p>
        <div className="flex flex-wrap gap-2.5">
          {SERVICES.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => toggle(s)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                service.includes(s)
                  ? "border-transparent bg-bone text-ink-950"
                  : "border-white/15 text-muted hover:border-white/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-4">Budget range</p>
        <div className="flex flex-wrap gap-2.5">
          {BUDGETS.map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBudget(b)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                budget === b
                  ? "border-transparent bg-bone text-ink-950"
                  : "border-white/15 text-muted hover:border-white/40"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="eyebrow mb-3 block" htmlFor="brief">
          Tell us about the project
        </label>
        <textarea
          id="brief"
          name="brief"
          rows={5}
          required
          placeholder="What are you making, and what does success look like?"
          className="w-full resize-none rounded-2xl border border-white/15 bg-white/[0.02] px-5 py-4 text-bone placeholder:text-muted/60 focus:border-white/40 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="btn-primary w-full justify-center sm:w-auto"
      >
        Send project brief <FiArrowUpRight />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow mb-3 block">
        {label} {required && <span className="text-ember">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-full border border-white/15 bg-white/[0.02] px-5 py-3.5 text-bone placeholder:text-muted/60 focus:border-white/40 focus:outline-none"
      />
    </div>
  );
}
