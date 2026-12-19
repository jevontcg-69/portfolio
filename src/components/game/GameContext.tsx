"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export type ViewMode = "platformer" | "clean";

export interface VisitorBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface HudToast {
  id: string;
  title: string;
  subtitle?: string;
  xp?: number;
  kind: "xp" | "badge" | "mode";
}

export const VISITOR_BADGES: VisitorBadge[] = [
  {
    id: "first_contact",
    title: "System Initialized",
    description: "Started exploring Jevon's interactive portfolio.",
    icon: "⚡",
  },
  {
    id: "quest_inspector",
    title: "Case Study Inspector",
    description: "Opened a full project dossier.",
    icon: "🗺️",
  },
  {
    id: "skill_scholar",
    title: "Chip Parkour / Analyst",
    description: "Bounced across or inspected 3+ competency nodes.",
    icon: "🧬",
  },
  {
    id: "chaos_slayer",
    title: "Chaos Eliminator",
    description: "Cleared an interactive game challenge!",
    icon: "🛡️",
  },
  {
    id: "crystal_hunter",
    title: "Coin & Crystal Collector",
    description: "Collected 10+ stars/crystals or survived a 5x Surge.",
    icon: "💎",
  },
  {
    id: "historian",
    title: "Story Explorer",
    description: "Explored 2+ chapters of Jevon's career progression.",
    icon: "📜",
  },
  {
    id: "full_clear",
    title: "Executive Clearance",
    description: "Reached Rank 3 (200+ Exploration Points).",
    icon: "👑",
  },
];

interface GameContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
  xp: number;
  level: number;
  rankTitle: string;
  nextLevelXp: number;
  levelProgressPct: number;
  completedActions: string[];
  unlockedBadges: string[];
  toasts: HudToast[];
  gameScreenshot: string | null;
  setGameScreenshot: (url: string) => void;
  awardXp: (actionId: string, amount: number, label: string) => void;
  unlockBadge: (badgeId: string) => void;
  dismissToast: (id: string) => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

// Default opens in Gamified Card Platformer mode (with 1-click Static CV toggle)
const STORAGE_KEY = "jevon_portfolio_gamestyle_v5";

const RANK_TITLES = [
  "Scout",
  "Systems Initiate",
  "Workflow Analyst",
  "Operations Strategist",
  "Principal Architect",
  "Executive Partner",
];

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>("platformer");
  const [xp, setXp] = useState<number>(0);
  const [completedActions, setCompletedActions] = useState<string[]>([]);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [toasts, setToasts] = useState<HudToast[]>([]);
  const [gameScreenshot, setGameScreenshot] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.mode === "platformer" || parsed.mode === "clean") {
          setModeState(parsed.mode);
        }
        if (typeof parsed.xp === "number") setXp(parsed.xp);
        if (Array.isArray(parsed.completedActions)) {
          setCompletedActions(parsed.completedActions);
        }
        if (Array.isArray(parsed.unlockedBadges)) {
          setUnlockedBadges(parsed.unlockedBadges);
        }
      }
    } catch {
      // ignore localStorage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ mode, xp, completedActions, unlockedBadges })
      );
    } catch {
      // ignore
    }
  }, [hydrated, mode, xp, completedActions, unlockedBadges]);

  const pushToast = useCallback((toast: Omit<HudToast, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const unlockBadge = useCallback(
    (badgeId: string) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(badgeId)) return prev;
        const badge = VISITOR_BADGES.find((b) => b.id === badgeId);
        if (badge) {
          pushToast({
            kind: "badge",
            title: `Unlocked: ${badge.icon} ${badge.title}`,
            subtitle: badge.description,
          });
        }
        return [...prev, badgeId];
      });
    },
    [pushToast]
  );

  const awardXp = useCallback(
    (actionId: string, amount: number, label: string) => {
      setCompletedActions((prevActions) => {
        if (prevActions.includes(actionId)) return prevActions;
        const nextActions = [...prevActions, actionId];

        setXp((prevXp) => {
          const nextXp = prevXp + amount;
          if (nextXp >= 200) {
            setTimeout(() => unlockBadge("full_clear"), 350);
          }
          return nextXp;
        });

        // Avoid spamming toasts on every single coin pickup; show milestone toasts instead!
        const quiet = actionId.startsWith("quiet:");
        if (!quiet && (!actionId.startsWith("coin:") || nextActions.filter((a) => a.startsWith("coin:")).length % 5 === 0)) {
          pushToast({
            kind: "xp",
            title: label,
            xp: amount,
          });
        }

        setTimeout(() => unlockBadge("first_contact"), 150);

        const skillCount = nextActions.filter((a) =>
          a.startsWith("skill:")
        ).length;
        if (skillCount >= 3) {
          setTimeout(() => unlockBadge("skill_scholar"), 300);
        }

        const chapterCount = nextActions.filter((a) =>
          a.startsWith("chapter:")
        ).length;
        if (chapterCount >= 2) {
          setTimeout(() => unlockBadge("historian"), 300);
        }

        if (actionId.startsWith("quest:")) {
          setTimeout(() => unlockBadge("quest_inspector"), 250);
        }

        return nextActions;
      });
    },
    [pushToast, unlockBadge]
  );

  const setMode = useCallback(
    (nextMode: ViewMode) => {
      setModeState(nextMode);
      const titles: Record<ViewMode, { title: string; subtitle: string }> = {
        platformer: {
          title: "Interactive Game Mode Activated",
          subtitle: "Bounce across real portfolio cards, dodge bugs & collect stars!",
        },
        clean: {
          title: "Static CV View Activated",
          subtitle: "Distraction-free executive layout — zero game overlays.",
        },
      };
      pushToast({
        kind: "mode",
        ...titles[nextMode],
      });
    },
    [pushToast]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "clean" ? "platformer" : "clean");
  }, [mode, setMode]);

  const resetProgress = useCallback(() => {
    setXp(0);
    setCompletedActions([]);
    setUnlockedBadges([]);
    pushToast({
      kind: "mode",
      title: "Session Progress Reset",
      subtitle: "Ready for a fresh run!",
    });
  }, [pushToast]);

  const level = Math.floor(xp / 100) + 1;
  const rankTitle =
    RANK_TITLES[Math.min(level - 1, RANK_TITLES.length - 1)] || "Architect";
  const nextLevelXp = level * 100;
  const levelProgressPct = xp % 100;

  return (
    <GameContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        xp,
        level,
        rankTitle,
        nextLevelXp,
        levelProgressPct,
        completedActions,
        unlockedBadges,
        toasts,
        gameScreenshot,
        setGameScreenshot,
        awardXp,
        unlockBadge,
        dismissToast,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
}
