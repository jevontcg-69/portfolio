"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  MapPin,
  Shield,
  Sparkles,
  Languages,
  Cpu,
  BarChart3,
  Footprints,
  FastForward,
} from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useGame } from "@/components/game/GameContext";

type CardTab = "stats" | "loadout" | "languages";

const EQUIPPED_LOADOUT = [
  { slot: "ERP Core", item: "Odoo 17 & AppSheet", rarity: "Primary" },
  { slot: "Database", item: "PostgreSQL & SQL", rarity: "Core" },
  { slot: "Frontend", item: "React, Next.js & Three.js", rarity: "Core" },
  { slot: "Analytics", item: "Python & Power BI", rarity: "Core" },
  { slot: "Automation", item: "Google Apps Script", rarity: "Active" },
  { slot: "Infra", item: "Docker & Linux VPS", rarity: "Active" },
];

export function CharacterSheetCard() {
  const { mode, awardXp } = useGame();
  const [activeTab, setActiveTab] = useState<CardTab>("stats");

  const handleTabChange = (tab: CardTab) => {
    setActiveTab(tab);
    awardXp(`hero-tab:${tab}`, 15, `Inspected ${tab.toUpperCase()}`);
  };

  return (
    <div
      data-platform
      className="relative rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-[#131b3f]/95 to-[#0c1129]/95 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
    >
      <div className="flex items-center gap-4 pb-5 border-b border-white/10">
        <div className="relative h-20 w-20 rounded-2xl overflow-hidden border-2 border-cyan-400/50 shadow-lg flex-shrink-0">
          <img
            src="/headshot.png"
            alt={PROFILE_DATA.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/40 font-mono text-[10px] font-bold text-cyan-300">
              B.Sc. (Hons) Physics
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-bold text-emerald-300">
              ACTIVE
            </span>
          </div>
          <h2 className="text-lg font-bold text-white mt-1 truncate">
            {PROFILE_DATA.name}
          </h2>
          <p className="text-xs text-cyan-200/80 truncate">
            {PROFILE_DATA.guild}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 bg-[#090d20] p-1 rounded-xl my-4 border border-white/5">
        <button
          onClick={() => handleTabChange("stats")}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "stats"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <BarChart3 className="h-3.5 w-3.5" />
          Core Pillars
        </button>
        <button
          onClick={() => handleTabChange("loadout")}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "loadout"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Cpu className="h-3.5 w-3.5" />
          Tech Stack
        </button>
        <button
          onClick={() => handleTabChange("languages")}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "languages"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Languages className="h-3.5 w-3.5" />
          Languages
        </button>
      </div>

      <div className="min-h-[235px]">
        {activeTab === "stats" && (
          <div className="space-y-3.5">
            {PROFILE_DATA.stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    {stat.label}
                  </span>
                  <span className="font-mono font-bold text-cyan-300">
                    {stat.value}/100
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800/90 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.value}%` }}
                    transition={{ duration: 0.7 }}
                    className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                  />
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "loadout" && (
          <div className="grid grid-cols-2 gap-2.5">
            {EQUIPPED_LOADOUT.map((gear) => (
              <div
                key={gear.slot}
                className="rounded-xl border border-white/10 bg-[#0b1026] p-3 hover:border-cyan-400/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] uppercase text-slate-400">
                    {gear.slot}
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300">
                    {gear.rarity}
                  </span>
                </div>
                <div className="text-xs font-bold text-white">{gear.item}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "languages" && (
          <div className="space-y-3.5">
            {PROFILE_DATA.languages.map((lang) => (
              <div key={lang.language} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">
                    {lang.language}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-cyan-300">
                    {lang.proficiency}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                    style={{ width: `${lang.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-emerald-400" />
          Physics First-Principles + Enterprise Delivery
        </span>
        {mode !== "clean" && (
          <span className="font-mono text-[10px] text-cyan-400">
            CLICK TABS FOR +XP
          </span>
        )}
      </div>
    </div>
  );
}

function ModeToggleBar() {
  const { mode, setMode } = useGame();
  return (
    <div
      data-platformer-ignore
      className="inline-flex flex-wrap items-center rounded-xl border border-cyan-400/30 bg-[#0b1330]/90 p-1 gap-1"
    >
      <span className="font-mono text-[10px] text-slate-400 px-2 hidden sm:inline">
        VIEW MODE:
      </span>
      <button
        onClick={() => setMode("platformer")}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
          mode === "platformer"
            ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow"
            : "text-slate-300 hover:text-white"
        }`}
      >
        <Footprints className="h-3.5 w-3.5" />
        Interactive Game
      </button>
      <button
        onClick={() => setMode("clean")}
        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
          mode === "clean"
            ? "bg-amber-400 text-slate-950 shadow"
            : "text-amber-300 hover:bg-amber-400/15"
        }`}
      >
        <FastForward className="h-3.5 w-3.5" />
        Skip to Static CV
      </button>
    </div>
  );
}

export function Hero() {
  const { mode } = useGame();

  const isPlatformer = mode === "platformer";
  const stepOffsets = isPlatformer
    ? ["", "sm:-translate-y-3", "sm:-translate-y-6", "sm:-translate-y-2"]
    : ["", "", "", ""];

  return (
    <section className="relative min-h-[calc(90vh-4rem)] flex items-center py-12 lg:py-16 overflow-hidden bg-transparent">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        {/* Top View Mode Switcher / Escape Hatch Banner */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <ModeToggleBar />
          {isPlatformer && (
            <span className="font-mono text-[11px] text-cyan-200/90 bg-cyan-500/10 border border-cyan-400/30 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              ⚡ Playable Portfolio • <strong>A/D</strong> Move • <strong>Space</strong> 2x Jump • <strong>S</strong> Slam • Complete all 4 Missions below!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-platform
                className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-400/30"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {PROFILE_DATA.cleanHeadline}
              </span>
              <span
                data-platform
                className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-white/5 text-slate-300 text-xs border border-white/10"
              >
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE_DATA.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Project Manager &amp; Systems Analyst{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-primary">
                Driving Operational Scale
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
              {PROFILE_DATA.summary}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href="#projects"
                data-platform
                className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold transition-all hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25"
              >
                View Projects &amp; Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/resume.pdf"
                target="_blank"
                data-platform
                className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-border bg-card/70 hover:bg-accent hover:border-cyan-400/40 transition-all font-medium"
              >
                <FileText className="mr-2 h-4 w-4 text-cyan-400" />
                Download Resume
              </Link>
            </div>

            {/* Stepped Impact Metric Platforms (Form a bouncy staircase in Platformer Mode!) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
              {PROFILE_DATA.impactMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  data-platform
                  title={metric.detail}
                  className={`rounded-xl border border-cyan-400/20 bg-[#111736]/90 p-3.5 transition-transform ${stepOffsets[idx]}`}
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-300/80 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <CharacterSheetCard />
          </div>
        </div>
      </div>
    </section>
  );
}
