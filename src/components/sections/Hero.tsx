import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@data/site.config";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col items-start gap-6 py-10 sm:py-16"
    >
      <motion.span
        variants={item}
        className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--color-border))] px-3 py-1 text-xs font-medium prose-muted"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Currently {siteConfig.role} at {siteConfig.company}
      </motion.span>

      <motion.h1
        variants={item}
        className="max-w-2xl text-4xl leading-tight sm:text-5xl md:text-6xl"
      >
        {siteConfig.name}, building{" "}
        <span className="text-[rgb(var(--color-accent))]">resilient systems</span>{" "}
        and thoughtful interfaces.
      </motion.h1>

      <motion.p variants={item} className="max-w-xl text-lg prose-muted">
        {siteConfig.shortBio}
      </motion.p>

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <a href="/resume" className="btn-primary">
          <Download size={16} /> Resume
        </a>
        <a href="/contact" className="btn-secondary">
          Contact <ArrowRight size={16} />
        </a>
        <a href="/projects" className="btn-secondary">
          View Work
        </a>
      </motion.div>
    </motion.div>
  );
}
