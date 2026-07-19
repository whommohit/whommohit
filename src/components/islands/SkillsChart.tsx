import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export interface SkillEntry {
  name: string;
  level: number; // 0-100
}

interface Props {
  skills: SkillEntry[];
}

export default function SkillsChart({ skills }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="space-y-4">
      {skills.map((skill) => (
        <div key={skill.name}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium">{skill.name}</span>
            <span className="prose-muted">{skill.level}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[rgb(var(--color-border))]/50">
            <motion.div
              className="h-full rounded-full bg-[rgb(var(--color-accent))]"
              initial={{ width: 0 }}
              animate={{ width: isInView ? `${skill.level}%` : 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
