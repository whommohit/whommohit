import { useState } from "react";

export interface TechEntry {
  name: string;
  years: number;
  projects: string[];
}

interface Props {
  stack: TechEntry[];
}

export default function TechStackGrid({ stack }: Props) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {stack.map((tech) => (
        <div
          key={tech.name}
          onMouseEnter={() => setActive(tech.name)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(tech.name)}
          onBlur={() => setActive(null)}
          tabIndex={0}
          className="card relative cursor-default text-center"
        >
          <p className="font-semibold">{tech.name}</p>
          <p className="mt-1 text-xs prose-muted">{tech.years} yrs</p>

          {active === tech.name && (
            <div className="absolute inset-x-2 top-full z-10 mt-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-elevated))] p-3 text-left text-xs shadow-lg">
              <p className="font-medium">Used in:</p>
              <ul className="mt-1 space-y-0.5 prose-muted">
                {tech.projects.length > 0 ? (
                  tech.projects.map((p) => <li key={p}>{p}</li>)
                ) : (
                  <li>No linked projects yet</li>
                )}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
