"use client";

import { useState } from "react";
import { QuestProject } from "@/data/portfolioData";
import { useGame } from "@/components/game/GameContext";
import {
  Lock,
  ShieldAlert,
  Truck,
  Volume2,
  Cpu,
  Globe,
  Gamepad2,
} from "lucide-react";

export function QuestVisual({
  project,
  className = "",
}: {
  project: QuestProject;
  className?: string;
}) {
  const { gameScreenshot } = useGame();
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // 1. STRICT NDA REDACTED VAULT VISUAL (Zero UI or confidential details exposed!)
  if (project.isStrictNda || project.visualTheme === "nda") {
    return (
      <div
        className={`relative w-full h-full p-5 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c1022] via-[#121833] to-[#080b18] ${className}`}
      >
        {/* Subtle Diagonal Classified Stripes */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #f59e0b 0px, #f59e0b 10px, transparent 10px, transparent 22px)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-400/40 font-mono text-[10px] font-bold text-amber-300">
            <Lock className="h-3 w-3" />
            CLASSIFIED // NDA
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            UI REDACTED
          </span>
        </div>

        {/* Redacted Wireframe Bars */}
        <div className="relative z-10 my-auto py-2 flex flex-col items-center justify-center text-center">
          <div className="h-11 w-11 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mb-2 shadow-lg shadow-amber-500/10">
            <ShieldAlert className="h-5 w-5 text-amber-300" />
          </div>
          <div className="font-mono text-xs font-bold text-slate-200 tracking-wide">
            INTERFACE &amp; SCHEMA RESTRICTED
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 max-w-[240px]">
            Protected by Client / Enterprise NDA. Public impact metrics verified on resume.
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-amber-300/80 pt-2 border-t border-white/10">
          <span>CONFIDENTIAL DEPLOYMENT</span>
          <span>{project.impactLoot[0] || "VERIFIED"}</span>
        </div>
      </div>
    );
  }

  // 2. PORTFOLIO QUEST: Use Live 3D WebGL Game Screenshot (with /game-screenshot.svg fallback!)
  if (project.visualTheme === "portfolio") {
    const gameSrc = gameScreenshot || "/game-screenshot.svg";
    return (
      <div
        className={`relative w-full h-full flex flex-col overflow-hidden bg-[#080d21] ${className}`}
      >
        <div className="flex items-center justify-between bg-[#090d1f] px-3 py-1.5 border-b border-white/10 text-[10px] font-mono text-cyan-300">
          <span className="inline-flex items-center gap-1.5">
            <Gamepad2 className="h-3 w-3 text-cyan-400" />
            INTERACTIVE DOM PLATFORMER PORTFOLIO
          </span>
          <span className="text-emerald-400">60FPS ENGINE</span>
        </div>
        <div className="relative flex-grow overflow-hidden">
          <img
            src={gameSrc}
            alt="3D Interactive RPG Portfolio World"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 3. PUBLIC SCREENSHOTS & OPEN-SOURCE IMAGES (Ultima, Harrison Labs, SESNA Matlab)
  const src = !imgFailed
    ? project.image_url || project.liveScreenshotUrl || null
    : null;

  if (src) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#0c1229] flex flex-col ${className}`}
      >
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center z-10">
            <span className="font-mono text-[11px] text-cyan-400/70">
              LOADING LIVE PREVIEW...
            </span>
          </div>
        )}
        {project.liveScreenshotUrl && !project.image_url && (
          <div className="flex items-center gap-1.5 bg-[#090d1f] px-3 py-1.5 border-b border-white/10 text-[10px] font-mono text-slate-400">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <Globe className="h-3 w-3 ml-1.5 text-cyan-400" />
            <span className="truncate text-slate-300">
              {project.demo_link?.replace(/^https?:\/\//, "")}
            </span>
          </div>
        )}
        <div className="relative flex-grow overflow-hidden">
          <img
            src={src}
            alt={project.title}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  // 4. Fallback if network offline for public sites
  const fallbackMap = {
    logistics: {
      icon: <Truck className="h-6 w-6 text-sky-400" />,
      badge: "ULTIMAGLOBALLOGISTIC.COM",
      title: "Corporate Web & Freight Ops Platform",
    },
    audio: {
      icon: <Volume2 className="h-6 w-6 text-fuchsia-400" />,
      badge: "HLABSINTERNATIONAL.COM",
      title: "Next.js SSG Car Audio Showcase",
    },
    energy: {
      icon: <Cpu className="h-6 w-6 text-amber-400" />,
      badge: "MATLAB / SIMULINK + PYTHON",
      title: "Hybrid PV-Diesel & Load Forecasting",
    },
  } as const;

  const fb =
    fallbackMap[project.visualTheme as keyof typeof fallbackMap] ||
    fallbackMap.logistics;

  return (
    <div
      className={`relative w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#101c3d] to-[#090e22] ${className}`}
    >
      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit">
        {fb.icon}
      </div>
      <div>
        <div className="font-bold text-sm text-white">{fb.title}</div>
        <div className="font-mono text-[10px] text-cyan-300 mt-1">
          {fb.badge}
        </div>
      </div>
    </div>
  );
}
