"use client";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, FileText } from "lucide-react";
import { profile, techBadges } from "@/data/content";
import { useState, useEffect } from "react";
import CVModal from "./CVModal";

interface RoleRotatorProps {
  roles: string[];
}

function RoleRotator({ roles }: RoleRotatorProps) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length]);
  return (
    <span className="relative inline-block">
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4 }}
        className="gradient-text font-semibold"
      >
        {roles[i]}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <>
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg animate-grid-pulse" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-neon/10 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-neon2/10 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border glass text-xs font-display text-muted mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            Available for projects · {profile.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-xl sm:text-2xl font-display h-9"
          >
            <RoleRotator roles={profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-muted max-w-xl leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-neon text-bg font-display font-semibold text-sm hover:shadow-[0_0_30px_rgba(57,255,139,0.4)] transition-shadow"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-neon/40 glass font-display text-sm text-neon hover:bg-neon/10 transition-colors"
            >
              <FileText size={16} /> View CV
            </button>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border glass font-display text-sm hover:border-neon/50 transition-colors"
            >
              <Download size={16} /> Download CV
            </a>
            <a
              href={profile.socials.email}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border glass font-display text-sm hover:border-neon2/50 transition-colors"
            >
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon/30 to-neon2/20 blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={profile.name}
              className="relative w-64 h-64 rounded-2xl object-cover border border-border"
            />
            {(["Dynamics 365", "Laravel", "Next.js"] as const).map((b, idx) => (
              <div
                key={b}
                className="absolute glass border border-border px-3 py-1.5 rounded-lg text-xs font-display text-neon animate-float"
                style={{
                  top: idx === 0 ? "-18px" : idx === 1 ? "50%" : "auto",
                  bottom: idx === 2 ? "-18px" : "auto",
                  left: idx === 1 ? "-90px" : "auto",
                  right: idx === 0 ? "-40px" : idx === 2 ? "-30px" : "auto",
                  animationDelay: `${idx * 1.5}s`,
                }}
              >
                {b}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 border-t border-border glass py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-10 text-sm font-display text-muted">
          {[...techBadges, ...techBadges].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-neon">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
