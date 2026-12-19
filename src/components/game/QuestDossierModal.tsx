"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ExternalLink,
  Github,
  X,
  Shield,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { QuestProject } from "@/data/portfolioData";
import { QuestVisual } from "@/components/game/QuestVisual";
import { useGame } from "@/components/game/GameContext";

export function QuestDossierModal({
  quest,
  onClose,
}: {
  quest: QuestProject | null;
  onClose: () => void;
}) {
  const { mode } = useGame();

  return (
    <AnimatePresence>
      {quest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-cyan-400/40 bg-[#0d132e] shadow-2xl"
          >
            {/* Modal Preview Banner */}
            <div className="relative h-52 sm:h-64 w-full border-b border-white/10">
              <QuestVisual project={quest} />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-black transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 font-mono text-xs font-bold text-cyan-300">
                    {quest.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                    {quest.clientOrOrg} • {quest.period}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] border ${
                      quest.isStrictNda
                        ? "bg-amber-500/15 border-amber-400/40 text-amber-300"
                        : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                    }`}
                  >
                    {quest.status}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {quest.title}
                </h3>
              </div>

              {/* Strict NDA Confidentiality Banner */}
              {quest.isStrictNda && (
                <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 flex items-start gap-3">
                  <Lock className="h-5 w-5 text-amber-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                      Confidentiality &amp; Non-Disclosure Notice
                    </div>
                    <p className="text-xs sm:text-sm text-amber-100/90 mt-1 leading-relaxed">
                      {quest.ndaNotice ||
                        "Application interfaces, internal schemas, and proprietary workflows are protected under NDA. Only high-level outcomes published on my official resume are shared below."}
                    </p>
                  </div>
                </div>
              )}

              {/* Challenge & Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-rose-400/20 bg-rose-950/20 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300 font-bold mb-1.5">
                    Business Context
                  </div>
                  <p className="text-sm text-slate-200/90 leading-relaxed">
                    {quest.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-cyan-400/20 bg-cyan-950/20 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 font-bold mb-1.5">
                    {quest.isStrictNda
                      ? "Public Executive Summary"
                      : "Solution Architecture"}
                  </div>
                  <p className="text-sm text-slate-200/90 leading-relaxed">
                    {quest.description}
                  </p>
                </div>
              </div>

              {/* Publicly Shareable Outcomes / Deliverables */}
              {quest.architecture.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-300 font-bold mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-cyan-400" />
                    {quest.isStrictNda
                      ? "Verified Public Outcomes (Resume Scope)"
                      : "Key System Deliverables"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quest.architecture.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 rounded-lg border border-white/10 bg-black/25 p-3 text-xs text-slate-200 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack & Links */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {quest.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  {quest.github_link && (
                    <Link
                      href={quest.github_link}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </Link>
                  )}
                  {quest.demo_link && (
                    <Link
                      href={quest.demo_link}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:from-cyan-400 hover:to-blue-500 transition-all"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Visit Live Site
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
