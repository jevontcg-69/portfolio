"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";

const STORY_CHAPTERS = [
  { id: "about", act: "ACT I", title: "Physicist's Lens" },
  { id: "journey", act: "ACT II", title: "Rise to Command" },
  { id: "skills", act: "ACT III", title: "The Arsenal" },
  { id: "projects", act: "ACT IV", title: "Quests & NDA Vault" },
  { id: "achievements", act: "ACT V", title: "Honors & Comms" },
];

export function StoryChapterRail() {
  const [activeId, setActiveId] = useState("about");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    STORY_CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveId(ch.id);
          }
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const currentChapter =
    STORY_CHAPTERS.find((c) => c.id === activeId) || STORY_CHAPTERS[0];

  return (
    <aside
      aria-label="Story Chapters"
      data-platformer-ignore
      className="hidden lg:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col items-end"
    >
      {!expanded ? (
        /* Ultra-compact collapsed tab — never blocks cards */
        <button
          onClick={() => setExpanded(true)}
          title="Expand Story Arc navigation"
          className="group flex items-center gap-1.5 rounded-l-xl rounded-r-md border border-cyan-400/30 bg-[#090e24]/85 px-2.5 py-2.5 text-cyan-300 shadow-lg backdrop-blur-md hover:border-cyan-400/60 hover:bg-[#0d1536] transition-all cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5 text-cyan-400 group-hover:-translate-x-0.5 transition-transform" />
          <div className="flex flex-col items-end leading-none">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
              {currentChapter.act}
            </span>
            <span className="text-[10px] font-bold text-cyan-200 mt-0.5 flex items-center gap-1">
              <Compass className="h-3 w-3 text-cyan-400" />
              Acts
            </span>
          </div>
        </button>
      ) : (
        /* Expanded Story Arc drawer */
        <div className="flex flex-col gap-1.5 rounded-2xl border border-cyan-400/30 bg-[#090e24]/92 p-3 backdrop-blur-xl shadow-2xl w-48">
          <div className="flex items-center justify-between px-1 pb-1 border-b border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
              Story Arc
            </span>
            <button
              onClick={() => setExpanded(false)}
              title="Collapse Story Arc"
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {STORY_CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setExpanded(false)}
                className={`group flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-all ${
                  isActive
                    ? "bg-cyan-500/20 border border-cyan-400/40 text-cyan-200"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full flex-shrink-0 transition-all ${
                    isActive ? "bg-cyan-400 scale-125" : "bg-slate-600"
                  }`}
                />
                <div className="leading-tight min-w-0">
                  <div className="font-mono text-[9px] uppercase opacity-75">
                    {ch.act}
                  </div>
                  <div className="text-[11px] font-semibold truncate">
                    {ch.title}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </aside>
  );
}
