import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { siteConfig } from "@data/site.config";

const allLinks = [
  ...siteConfig.nav,
  { label: "Skills", href: "/skills" },
  { label: "Timeline", href: "/timeline" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "Open Source", href: "/open-source" },
  { label: "GitHub Dashboard", href: "/github" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Services", href: "/services" },
  { label: "Achievements", href: "/achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Research", href: "/research" },
  { label: "Notes", href: "/notes" },
  { label: "Reading List", href: "/reading-list" },
  { label: "Now", href: "/now" },
  { label: "Uses", href: "/uses" },
  { label: "Goals", href: "/goals" },
  { label: "Fun", href: "/fun" },
  { label: "FAQ", href: "/faq" },
  { label: "Changelog", href: "/changelog" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    function handleTrigger() {
      setOpen(true);
    }
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("open-command-palette", handleTrigger);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("open-command-palette", handleTrigger);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  if (!open) return null;

  const filtered = allLinks.filter((l) =>
    l.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 px-4 pt-24"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-elevated))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[rgb(var(--color-border))] px-4 py-3">
          <Search size={16} className="opacity-50" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page…"
            aria-label="Search pages"
            className="w-full bg-transparent text-sm outline-none"
          />
          <kbd className="rounded border border-[rgb(var(--color-border))] px-1.5 py-0.5 text-[10px] opacity-60">
            Esc
          </kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm prose-muted">No matches</li>
          )}
          {filtered.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-[rgb(var(--color-border))]/40"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
