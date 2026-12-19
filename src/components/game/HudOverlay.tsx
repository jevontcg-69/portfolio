"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame, VISITOR_BADGES } from "./GameContext";
import { Trophy, Sparkles, RotateCcw, ChevronUp, X, Gamepad2 } from "lucide-react";

export function HudOverlay() {
  const {
    mode,
    xp,
    level,
    rankTitle,
    levelProgressPct,
    unlockedBadges,
    toasts,
    dismissToast,
    resetProgress,
  } = useGame();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Bottom-Left Compact Rank & Trophies Pill (Desktop only, never crowds platformer bar) */}
      {mode !== "clean" && (
        <div
          data-platformer-ignore
          className="fixed left-4 bottom-4 z-40 max-w-xs hidden 2xl:block"
        >
          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                className="mb-2 rounded-2xl border border-cyan-500/30 bg-[#0d1330]/95 p-4 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                      Explorer Log
                    </p>
                    <h4 className="text-sm font-bold text-foreground">
                      LVL {level} • {rankTitle}
                    </h4>
                  </div>
                  <button
                    onClick={resetProgress}
                    title="Reset XP & Trophies"
                    className="inline-flex items-center gap-1 rounded-md border border-border/60 px-2 py-1 text-[10px] font-mono text-muted-foreground hover:text-foreground hover:border-cyan-500/40 transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>

                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between text-[11px] font-mono text-muted-foreground">
                    <span>Total XP: {xp}</span>
                    <span>{levelProgressPct}/100 to LVL {level + 1}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500"
                      style={{ width: `${levelProgressPct}%` }}
                    />
                  </div>
                </div>

                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  Session Trophies ({unlockedBadges.length}/{VISITOR_BADGES.length})
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {VISITOR_BADGES.map((badge) => {
                    const unlocked = unlockedBadges.includes(badge.id);
                    return (
                      <div
                        key={badge.id}
                        title={badge.description}
                        className={`rounded-lg border p-2 text-xs transition-all ${
                          unlocked
                            ? "border-amber-400/40 bg-amber-500/10 text-foreground"
                            : "border-border/40 bg-slate-900/50 text-muted-foreground opacity-50"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-medium truncate">
                          <span>{unlocked ? badge.icon : "🔒"}</span>
                          <span className="truncate text-[11px]">{badge.title}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="group flex items-center gap-3 rounded-full border border-cyan-500/30 bg-[#0d1330]/90 px-4 py-2.5 text-left shadow-lg shadow-cyan-500/10 backdrop-blur-md hover:border-cyan-400/60 transition-all"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-400/30">
              <Gamepad2 className="h-4 w-4" />
            </div>
            <div className="pr-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-cyan-300">
                  LVL {level}
                </span>
                <span className="text-xs font-medium text-foreground">
                  {rankTitle}
                </span>
                <span className="font-mono text-[10px] text-amber-300">
                  🏆 {unlockedBadges.length}/{VISITOR_BADGES.length}
                </span>
              </div>
              <div className="mt-1 h-1.5 w-32 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
                  style={{ width: `${Math.max(8, levelProgressPct)}%` }}
                />
              </div>
            </div>
            <ChevronUp
              className={`h-4 w-4 text-muted-foreground transition-transform ${
                drawerOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}

      {/* Top-Right Tactical Toast Stack (clear of bottom HUD & right Story Arc) */}
      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-xs">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-xl ${
                toast.kind === "badge"
                  ? "border-amber-400/50 bg-[#1a1528]/95 text-amber-100"
                  : toast.kind === "xp"
                  ? "border-cyan-400/40 bg-[#0d1633]/95 text-cyan-50"
                  : "border-violet-400/40 bg-[#131530]/95 text-slate-100"
              }`}
            >
              <div className="mt-0.5 flex-shrink-0">
                {toast.kind === "badge" ? (
                  <Trophy className="h-5 w-5 text-amber-400" />
                ) : (
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                )}
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold leading-snug">{toast.title}</p>
                  {toast.xp && (
                    <span className="rounded-full bg-cyan-400/20 border border-cyan-400/40 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                      +{toast.xp} XP
                    </span>
                  )}
                </div>
                {toast.subtitle && (
                  <p className="text-[11px] text-slate-300/80 mt-0.5 leading-snug">
                    {toast.subtitle}
                  </p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
