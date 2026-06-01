"use client";
import { motion } from "framer-motion";
import { Database, Server, Layout, Cloud, FlaskConical, Wifi } from "lucide-react";
import { skillGroups } from "@/data/content";
import { SectionHeading } from "./Section";
import { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [Database, Server, Layout, Cloud, FlaskConical, Wifi];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-5 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="02"
          title="Skills & Stack"
          subtitle="The tools I use to design, build and integrate business systems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gi) => {
            const Icon = icons[gi];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="glass glow-border border border-border rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${group.accent}1A` }}
                  >
                    <Icon size={20} style={{ color: group.accent }} />
                  </div>
                  <h3 className="font-display font-semibold">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 rounded-md bg-bg border border-border text-[#C7D2DC] hover:border-neon/40 hover:text-neon transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
