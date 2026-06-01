"use client";
import { useEffect, useRef } from "react";
import { X, Download, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CVModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CVModal({ open, onClose }: CVModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(6,12,18,0.85)", backdropFilter: "blur(8px)" }}
          onClick={(e) => e.target === overlayRef.current && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl border border-border overflow-hidden"
            style={{ background: "#0b1420" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border glass shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                <span className="font-display font-semibold text-sm tracking-wide">
                  Cosmas Cheruiyot — Curriculum Vitae
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border glass text-xs font-display text-muted hover:text-neon hover:border-neon/40 transition-colors"
                >
                  <ExternalLink size={13} /> Open in Tab
                </a>
                <a
                  href="/cv.pdf"
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-neon/10 border border-neon/30 text-neon text-xs font-display hover:bg-neon/20 transition-colors"
                >
                  <Download size={13} /> Download
                </a>
                <button
                  onClick={onClose}
                  className="ml-1 p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close CV"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 bg-[#1a1f2e] relative">
              <iframe
                src="/cv.pdf#toolbar=0&navpanes=0&scrollbar=1"
                className="w-full h-full border-0"
                title="Cosmas Cheruiyot — CV"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
