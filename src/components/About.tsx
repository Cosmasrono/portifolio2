"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { about, stats, profile } from "@/data/content";
import { SectionHeading, Reveal } from "./Section";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01" title="About Me" />

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12">
          <Reveal>
            {/* Profile photo — mobile only (hero shows it on desktop) */}
            <div className="flex lg:hidden justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon/30 to-neon2/20 blur-2xl" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative w-40 h-40 rounded-2xl object-cover border border-border"
                />
              </div>
            </div>
            <p className="text-lg leading-relaxed text-[#C7D2DC]">{about.intro}</p>
            <p className="mt-5 leading-relaxed text-muted">{about.detail}</p>

            <div className="mt-8 glass glow-border border border-border rounded-xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-neon/10 flex items-center justify-center shrink-0">
                <GraduationCap className="text-neon" size={22} />
              </div>
              <div>
                <p className="font-semibold">{about.education.school}</p>
                <p className="text-sm text-muted">{about.education.degree}</p>
                <span className="inline-block mt-2 text-xs font-display text-neon border border-neon/30 rounded px-2 py-0.5">
                  {about.education.status}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 content-start">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass glow-border border border-border rounded-xl p-5 text-center"
              >
                <div className="font-display text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-muted mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
