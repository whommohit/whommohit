import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface ProjectCard {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  tags: string[];
  image?: string;
}

interface Props {
  projects: ProjectCard[];
}

export default function ProjectFilter({ projects }: Props) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesTag = !activeTag || p.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [projects, query, activeTag]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-50"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by name, tech, or keyword…"
            aria-label="Search projects"
            className="w-full rounded-full border border-[rgb(var(--color-border))] bg-transparent py-2 pl-9 pr-4 text-sm outline-none focus-visible:outline-2 focus-visible:outline-[rgb(var(--color-accent))]"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            activeTag === null
              ? "bg-[rgb(var(--color-accent))] text-white"
              : "bg-[rgb(var(--color-border))]/40 hover:bg-[rgb(var(--color-border))]/60"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            aria-pressed={activeTag === tag}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeTag === tag
                ? "bg-[rgb(var(--color-accent))] text-white"
                : "bg-[rgb(var(--color-border))]/40 hover:bg-[rgb(var(--color-border))]/60"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm prose-muted" role="status">
        {filtered.length} project{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <a
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="card flex flex-col gap-3 transition-transform hover:-translate-y-1"
          >
            {project.image && (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                width={600}
                height={340}
                className="aspect-video w-full rounded-xl object-cover"
              />
            )}
            <div>
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm prose-muted line-clamp-2">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-full bg-[rgb(var(--color-border))]/40 px-2.5 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-10 text-center prose-muted">
            No projects match that search. Try a different term.
          </p>
        )}
      </div>
    </div>
  );
}
