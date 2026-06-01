"use client";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { posts } from "@/data/content";
import { SectionHeading } from "./Section";

export default function Blog() {
  return (
    <section id="blog" className="relative py-24 px-5 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="06"
          title="Writing"
          subtitle="Articles on ERP integrations, full-stack development, and DevOps."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {posts.map((post, i) => (
            <motion.a
              key={post.title}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="group glass glow-border border border-border rounded-xl p-6 block"
            >
              <div className="flex items-center gap-3 text-xs font-display text-muted mb-3">
                <span>{post.date}</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>
              <h3 className="text-lg font-bold group-hover:text-neon transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">{post.excerpt}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-display text-neon">
                Read article
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
