"use client";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { certifications } from "@/data/content";
import { SectionHeading } from "./Section";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="05" title="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass glow-border border border-border rounded-xl p-5"
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                style={{ background: `${c.color}1A` }}
              >
                <BadgeCheck size={22} style={{ color: c.color }} />
              </div>
              <h3 className="font-semibold leading-snug">{c.name}</h3>
              <p className="text-sm text-muted mt-1">{c.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
