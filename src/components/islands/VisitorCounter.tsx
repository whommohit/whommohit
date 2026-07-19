import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitor-count")
      .then((res) => res.json())
      .then((data: { count: number | null }) => setCount(data.count))
      .catch(() => setCount(null));
  }, []);

  if (count === null) return null;

  return (
    <p className="flex items-center gap-1.5 text-xs prose-muted">
      <Eye size={13} /> {count.toLocaleString()} visits
    </p>
  );
}
