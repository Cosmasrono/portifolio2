"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";
import { SectionHeading } from "./Section";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-5 bg-surface/40">
      <div className="max-w-4xl mx-auto">
        <SectionHeading index="04" title="Experience" />

        <div className="relative pl-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-neon via-border to-transparent" />

          {experience.map((e, i) => (
            <motion.div
              key={e.org}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative pb-10 last:pb-0"
            >
              <span className="absolute -left-[29px] top-1.5 w-4 h-4 rounded-full bg-bg border-2 border-neon shadow-[0_0_12px_rgba(57,255,139,0.5)]" />
              <div className="glass glow-border border border-border rounded-xl p-5">
                <div className="flex items-center gap-2 flex-wrap">
                  <Briefcase size={16} className="text-neon" />
                  <h3 className="font-semibold">{e.role}</h3>
                  <span className="text-muted">·</span>
                  <span className="text-neon2 font-display text-sm">{e.org}</span>
                </div>
                <p className="text-xs font-display text-muted mt-1">{e.period}</p>
                <p className="text-sm text-muted mt-3 leading-relaxed">{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
