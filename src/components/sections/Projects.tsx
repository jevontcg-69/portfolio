"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ExternalLink,
  Github,
  Sparkles,
  ArrowUpRight,
  Lock,
} from "lucide-react";
import { QUEST_PROJECTS, QuestProject } from "@/data/portfolioData";
import { fetchSyncedProjects } from "@/lib/portfolioSync";
import { QuestVisual } from "@/components/game/QuestVisual";
import { QuestDossierModal } from "@/components/game/QuestDossierModal";
import { useGame } from "@/components/game/GameContext";

type FilterTab =
  | "All"
  | "Live & Open-Source"
  | "NDA Protected"
  | "Web & Full-Stack"
  | "R&D & Data Science";

export function Projects({ showAll = false }: { showAll?: boolean }) {
  const { mode, awardXp } = useGame();
  const [projects, setProjects] = useState<QuestProject[]>(QUEST_PROJECTS);
  const [filter, setFilter] = useState<FilterTab>("All");
  const [selectedQuest, setSelectedQuest] = useState<QuestProject | null>(null);

  useEffect(() => {
    fetchSyncedProjects().then(setProjects);
  }, []);

  const filtered = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Live & Open-Source") return !p.isStrictNda;
    if (filter === "NDA Protected") return Boolean(p.isStrictNda);
    return p.category === filter;
  });

  const handleOpenQuest = (project: QuestProject) => {
    setSelectedQuest(project);
    awardXp(`quest:${project.id}`, 25, `Quest Inspected: ${project.title}`);
  };

  const tabs: FilterTab[] = [
    "All",
    "Live & Open-Source",
    "NDA Protected",
    "Web & Full-Stack",
    "R&D & Data Science",
  ];

  return (
    <section id="projects" className="py-24 bg-transparent relative">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-2">
              Projects &amp; Case Studies
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Public platforms include live previews; enterprise client deployments redact UI under NDA.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-card border border-border p-1.5 rounded-xl w-fit">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Quest Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() => handleOpenQuest(project)}
              className={`group relative flex flex-col rounded-2xl border bg-[#101634]/85 hover:-translate-y-1 transition-all duration-300 overflow-hidden shadow-lg cursor-pointer ${
                project.isStrictNda
                  ? "border-amber-500/20 hover:border-amber-400/50"
                  : "border-white/10 hover:border-cyan-400/50"
              }`}
            >
              {/* Visual Header */}
              <div className="aspect-video w-full relative overflow-hidden border-b border-white/10">
                <QuestVisual project={project} />
                {!project.isStrictNda && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                    <span className="px-2.5 py-0.5 rounded-md font-mono text-[10px] font-semibold bg-[#090d20]/85 backdrop-blur-md border border-white/15 text-slate-200">
                      {project.category}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 text-xs text-cyan-300/90 font-medium mb-1">
                  <span className="truncate">{project.clientOrOrg}</span>
                  <span className="font-mono text-[11px] text-slate-400 flex-shrink-0">
                    {project.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300/85 line-clamp-2 mb-4 leading-relaxed">
                  {project.summary}
                </p>

                {/* Impact Loot Badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.impactLoot.slice(0, 2).map((loot) => (
                    <span
                      key={loot}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-mono text-[10px] font-semibold ${
                        project.isStrictNda
                          ? "bg-amber-500/10 border-amber-400/25 text-amber-200"
                          : "bg-emerald-500/10 border-emerald-400/25 text-emerald-300"
                      }`}
                    >
                      {project.isStrictNda ? (
                        <Lock className="h-2.5 w-2.5" />
                      ) : (
                        <Sparkles className="h-2.5 w-2.5" />
                      )}
                      {loot}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech_stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-white/5 text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 4 && (
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-white/5 text-slate-400 border border-white/10">
                      +{project.tech_stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                    {project.isStrictNda
                      ? "View Public NDA Summary"
                      : "Read Case Study"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>

                  <div
                    className="flex items-center gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.github_link && (
                      <Link
                        href={project.github_link}
                        target="_blank"
                        title="GitHub Repository"
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        <Github className="h-4 w-4" />
                      </Link>
                    )}
                    {project.demo_link ? (
                      <Link
                        href={project.demo_link}
                        target="_blank"
                        title="Live Website"
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </Link>
                    ) : project.isStrictNda ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300/90">
                        <Lock className="h-3 w-3" />
                        NDA
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <QuestDossierModal
        quest={selectedQuest}
        onClose={() => setSelectedQuest(null)}
      />
    </section>
  );
}
