"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, LucideIcon } from "lucide-react";
import { profile } from "@/data/content";

interface SocialProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

function Social({ href, icon: Icon, label }: SocialProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-lg glass border border-border flex items-center justify-center text-muted hover:text-neon hover:border-neon/50 transition-colors"
    >
      <Icon size={20} />
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-neon/10 blur-[150px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto text-center"
      >
        <p className="font-display text-neon text-sm mb-4">07 — Get in touch</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Let&apos;s build something <span className="gradient-text">that works</span>.
        </h2>
        <p className="mt-5 text-muted max-w-xl mx-auto">
          Whether you need an ERP integration, a full-stack application, or an ICT systems
          consultant — I&apos;d love to hear about it.
        </p>

        <a
          href={profile.socials.email}
          className="group inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-md bg-neon text-bg font-display font-semibold hover:shadow-[0_0_40px_rgba(57,255,139,0.5)] transition-shadow"
        >
          {profile.email}
          <ArrowUpRight
            size={18}
            className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"
          />
        </a>

        <div className="flex items-center justify-center gap-4 mt-10">
          <Social href={profile.socials.github} icon={Github} label="GitHub" />
          <Social href={profile.socials.linkedin} icon={Linkedin} label="LinkedIn" />
          <Social href={profile.socials.email} icon={Mail} label="Email" />
        </div>
      </motion.div>

      <footer className="relative max-w-6xl mx-auto mt-24 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p className="font-display">
          <span className="text-neon">{"<"}</span>CR<span className="text-neon">{"/>"}</span> ·{" "}
          {profile.name}
        </p>
        <p>© {new Date().getFullYear()} — Built with Next.js & Tailwind</p>
      </footer>
    </section>
  );
}
