import { useState } from "react";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p className="text-sm text-emerald-600 dark:text-emerald-400">You're subscribed — thanks!</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <Mail size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          className="w-full rounded-full border border-[rgb(var(--color-border))] bg-transparent py-2 pl-8 pr-3 text-sm outline-none focus-visible:outline-2 focus-visible:outline-[rgb(var(--color-accent))]"
        />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary px-4 py-2 text-sm">
        {status === "loading" ? "…" : "Subscribe"}
      </button>
      {status === "error" && <p className="sr-only">Signup failed, please try again.</p>}
    </form>
  );
}
