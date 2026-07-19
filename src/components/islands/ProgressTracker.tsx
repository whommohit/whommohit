import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Goal {
  label: string;
  progress: number;
}

interface Props {
  goals: Goal[];
}

export default function ProgressTracker({ goals }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="space-y-4">
      {goals.map((goal) => (
        <div key={goal.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium">{goal.label}</span>
            <span className="prose-muted">{goal.progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[rgb(var(--color-border))]/50">
            <motion.div
              className="h-full rounded-full bg-[rgb(var(--color-accent))]"
              initial={{ width: 0 }}
              animate={{ width: isInView ? `${goal.progress}%` : 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
