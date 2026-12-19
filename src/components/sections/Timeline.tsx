"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Code2,
  ChevronDown,
  Sparkles,
  MapPin,
  ArrowRightLeft,
} from "lucide-react";
import { JOURNEY_NODES, JourneyNode } from "@/data/portfolioData";
import { fetchSyncedJourney } from "@/lib/portfolioSync";
import { useGame } from "@/components/game/GameContext";

type Filter = "all" | "career" | "education";

export function Timeline() {
  const { mode, awardXp } = useGame();
  const [nodes, setNodes] = useState<JourneyNode[]>(JOURNEY_NODES);
  const [filter, setFilter] = useState<Filter>("all");
  const [lensMode, setLensMode] = useState<Record<string, "before" | "after">>({});
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "ers-specialist",
    "freelance-consultant",
  ]);

  useEffect(() => {
    fetchSyncedJourney().then(setNodes);
  }, []);

  const toggleExpand = (node: JourneyNode) => {
    setExpandedIds((prev) =>
      prev.includes(node.id)
        ? prev.filter((id) => id !== node.id)
        : [...prev, node.id]
    );
    awardXp(`chapter:${node.id}`, 20, `Explored: ${node.title}`);
  };

  const toggleLens = (e: React.MouseEvent, node: JourneyNode) => {
    e.stopPropagation();
    setLensMode((prev) => {
      const curr = prev[node.id] || "after";
      const next = curr === "after" ? "before" : "after";
      return { ...prev, [node.id]: next };
    });
    awardXp(`lens:${node.id}`, 10, `Compared Chaos vs. Order: ${node.organization}`);
  };

  const filtered = nodes.filter((n) => {
    if (filter === "all") return true;
    if (filter === "career") {
      return n.eraType === "career" || n.eraType === "consulting";
    }
    return n.eraType === "education" || n.eraType === "leadership";
  });

  const getEraIcon = (era: JourneyNode["eraType"]) => {
    switch (era) {
      case "career":
        return <Briefcase className="h-4 w-4 text-cyan-400" />;
      case "consulting":
        return <Code2 className="h-4 w-4 text-violet-400" />;
      default:
        return <GraduationCap className="h-4 w-4 text-amber-400" />;
    }
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Experience &amp; Education
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-2">
              Career Progression
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Click any role to expand key deliverables and before-vs-after operational impact.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-card border border-border p-1 rounded-xl w-fit">
            {(
              [
                { key: "all", label: "Full Story" },
                { key: "career", label: "Career & Consulting" },
                { key: "education", label: "Academic Roots" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab.key
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400/70 via-violet-500/40 to-transparent" />

          <div className="space-y-6">
            {filtered.map((item, idx) => {
              const isExpanded = expandedIds.includes(item.id);
              const activeLens = lensMode[item.id] || "after";
              const hasLens = Boolean(item.chaosBefore && item.orderAfter);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative pl-14"
                >
                  <div
                    className={`absolute left-1 top-5 h-9 w-9 rounded-xl border flex items-center justify-center z-10 ${
                      item.status === "ACTIVE"
                        ? "bg-cyan-950 border-cyan-400 shadow-lg shadow-cyan-500/25"
                        : "bg-[#111733] border-border"
                    }`}
                  >
                    {getEraIcon(item.eraType)}
                  </div>

                  <div
                    onClick={() => toggleExpand(item)}
                    className={`rounded-2xl border p-6 transition-all cursor-pointer ${
                      isExpanded
                        ? "border-cyan-400/40 bg-gradient-to-br from-[#131b3d] to-[#0d122a] shadow-xl"
                        : "border-border/60 bg-card/60 hover:border-cyan-400/30 hover:bg-card"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-slate-200">
                          {item.year}
                        </span>
                        {item.status === "ACTIVE" && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-bold text-emerald-300">
                            CURRENT ERA
                          </span>
                        )}
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-muted-foreground transition-transform ${
                          isExpanded ? "rotate-180 text-cyan-300" : ""
                        }`}
                      />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cyan-200/80 mt-1">
                      <span className="font-semibold">{item.organization}</span>
                      {item.location && (
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-300/85 mt-2.5 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>

                    {item.loot.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3.5">
                        {item.loot.map((pill) => (
                          <span
                            key={pill}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-400/25 font-mono text-[11px] font-semibold text-cyan-200"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}

                    <AnimatePresence>
                      {isExpanded && (item.highlights.length > 0 || hasLens) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          {hasLens && (
                            <div
                              onClick={(e) => toggleLens(e, item)}
                              className={`mt-4 rounded-xl border p-3.5 transition-all ${
                                activeLens === "before"
                                  ? "border-rose-400/35 bg-rose-950/25"
                                  : "border-emerald-400/35 bg-emerald-950/25"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span
                                  className={`font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                                    activeLens === "before"
                                      ? "text-rose-300"
                                      : "text-emerald-300"
                                  }`}
                                >
                                  {activeLens === "before"
                                    ? "Before — Operational Challenge"
                                    : "After — System Delivered"}
                                </span>
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300 hover:underline">
                                  <ArrowRightLeft className="h-3 w-3" />
                                  Toggle Before / After
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                {activeLens === "before"
                                  ? item.chaosBefore
                                  : item.orderAfter}
                              </p>
                            </div>
                          )}

                          {item.highlights.length > 0 && (
                            <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                              {item.highlights.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="text-sm text-slate-200/90 flex items-start gap-2.5 leading-relaxed"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
