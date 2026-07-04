"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";

const TOPICS = [
  "Correction",
  "Review request",
  "Comparison request",
  "Partnership",
  "Something else",
] as const;

const fieldClass =
  "w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus-visible:border-signal";

/**
 * Unique, no-backend contact form: a topic chooser plus the message, composed
 * into a mailto: so it works on a static deploy. The address is also shown in
 * plain text on the page.
 */
export function ContactForm() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] from ${name || "a reader"}`);
    const body = encodeURIComponent(
      `Topic: ${topic}\n\n${message}\n\n— ${name || "Anonymous"}${
        email ? ` (${email})` : ""
      }`,
    );
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset>
        <legend className="mb-2.5 text-sm font-medium text-ink">
          What&rsquo;s this about?
        </legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                topic === t
                  ? "border-signal bg-signal/10 text-signal"
                  : "border-hairline text-muted hover:border-muted hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Name
          </label>
          <input
            id="cf-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={fieldClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className={fieldClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-message"
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="cf-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder={`Tell me about your ${topic.toLowerCase()}…`}
        />
      </div>

      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        Send message
      </button>
      <p className="text-xs text-muted">
        This opens your email app with everything filled in — nothing is stored
        on this site.
      </p>
    </form>
  );
}
