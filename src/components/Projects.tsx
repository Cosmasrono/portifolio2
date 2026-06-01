"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { SectionHeading } from "./Section";

interface RowProps {
  label: string;
  text: string;
  color: string;
}

function Row({ label, text, color }: RowProps) {
  return (
    <div className="flex gap-3">
      <span
        className="font-display text-xs uppercase tracking-wider shrink-0 w-16 pt-0.5"
        style={{ color }}
      >
        {label}
      </span>
      <span className="text-muted leading-relaxed">{text}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          title="Featured Projects"
          subtitle="Real problems, real solutions — each project framed as a case study."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group glass glow-border border border-border rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <span className="absolute top-3 left-3 text-xs font-display text-neon bg-bg/80 border border-neon/30 rounded px-2 py-1">
                  {p.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold flex items-start justify-between gap-2">
                  {p.title}
                  <ArrowUpRight
                    size={20}
                    className="text-muted group-hover:text-neon group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
                  />
                </h3>

                <div className="mt-4 space-y-3 text-sm flex-1">
                  <Row label="Problem" text={p.problem} color="#FF6B6B" />
                  <Row label="Solution" text={p.solution} color="#00E0FF" />
                  <Row label="Impact" text={p.impact} color="#39FF8B" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-display px-2.5 py-1 rounded bg-bg border border-border text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
