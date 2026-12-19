"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_BRANCHES, SkillNode } from "@/data/portfolioData";
import { useGame } from "@/components/game/GameContext";
import { GitBranch, CheckCircle2, Sparkles, Layers } from "lucide-react";

export function Skills() {
  const { mode, awardXp } = useGame();
  const [selectedNode, setSelectedNode] = useState<SkillNode>(
    SKILL_BRANCHES[0].nodes[0]
  );

  const handleSelectNode = (node: SkillNode) => {
    setSelectedNode(node);
    awardXp(`skill:${node.id}`, 15, `Skill Inspected: ${node.name}`);
  };

  return (
    <section
      id="skills"
      className="py-24 bg-[#0c112b]/80 border-y border-border/50 relative overflow-hidden"
    >
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Act III • Core Competencies &amp; Technical Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-3">
            Project Management, Systems Analysis &amp; Engineering
          </h2>
          <p className="text-muted-foreground">
            Click any competency node to inspect proficiency, practical execution, and the production deployments where it was applied.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3 Skill Branches */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILL_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="rounded-2xl border border-white/10 bg-[#101634]/90 p-5 flex flex-col"
              >
                <div className="mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-cyan-300 font-mono text-[10px] uppercase tracking-wider mb-1">
                    <GitBranch className="h-3.5 w-3.5" />
                    Competency Pillar
                  </div>
                  <h3 className="text-lg font-bold text-white">{branch.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug">
                    {branch.subtitle}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {branch.nodes.map((node) => {
                    const active = selectedNode.id === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => handleSelectNode(node)}
                        className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                          active
                            ? "border-cyan-400 bg-cyan-500/15 shadow-md shadow-cyan-500/15"
                            : "border-white/10 bg-[#0b1026]/80 hover:border-cyan-400/40"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-semibold text-white leading-snug">
                            {node.name}
                          </span>
                          <span className="font-mono text-[10px] text-cyan-300 flex-shrink-0">
                            {node.level}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              branch.accent === "cyan"
                                ? "bg-gradient-to-r from-cyan-400 to-blue-500"
                                : branch.accent === "violet"
                                ? "bg-gradient-to-r from-violet-400 to-fuchsia-500"
                                : "bg-gradient-to-r from-emerald-400 to-teal-400"
                            }`}
                            style={{ width: `${node.level}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Skill Node Inspector */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-cyan-400/40 bg-gradient-to-b from-[#151e46] to-[#0d132d] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 font-mono text-[10px] font-bold text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  {selectedNode.tier} Proficiency ({selectedNode.level}%)
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {selectedNode.name}
              </h3>

              <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden mb-4">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${selectedNode.level}%` }}
                />
              </div>

              <p className="text-sm text-slate-200/90 leading-relaxed mb-6">
                {selectedNode.description}
              </p>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2.5">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Proven in Production Quests
                </div>
                <div className="space-y-2">
                  {selectedNode.usedIn.map((questName) => (
                    <div
                      key={questName}
                      className="flex items-center gap-2 rounded-lg bg-black/25 border border-white/10 px-3 py-2 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{questName}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
