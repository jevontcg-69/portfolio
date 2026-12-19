"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useGame } from "./GameContext";
import {
  MapPin,
  RotateCcw,
  Sparkles,
  FastForward,
  Heart,
  Bug,
  Target,
  CheckCircle2,
  Circle,
  Trophy,
  ChevronUp,
  X,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types (all coordinates are DOCUMENT coordinates inside a position:absolute
// world layer, so the browser compositor scrolls them in 100% lockstep with
// the real portfolio cards — ZERO scroll lag!)
// ---------------------------------------------------------------------------
interface DomPlatform {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  el: HTMLElement;
  clickable: boolean;
  label: string;
}

interface StarCoin {
  id: number;
  plat: DomPlatform;
  offFrac: number;
  collected: boolean;
}

interface Spike {
  id: number;
  plat: DomPlatform;
  offFrac: number;
  w: number;
}

interface BoostPad {
  id: number;
  plat: DomPlatform;
  offFrac: number;
  cooldown: number;
}

interface Crawler {
  id: number;
  plat: DomPlatform;
  t: number; // 0..1 along card width
  dir: 1 | -1;
  speed: number; // px/s
  alive: boolean;
  respawnTimer: number;
}

interface Drone {
  id: number;
  plat: DomPlatform;
  amp: number;
  phase: number;
  freq: number;
  alive: boolean;
  respawnTimer: number;
  isBoss?: boolean;
}

interface Checkpoint {
  id: number;
  plat: DomPlatform;
  offFrac: number;
  active: boolean;
}

interface GoalBeacon {
  plat: DomPlatform;
  offFrac: number;
  reached: boolean;
}

interface SafePoint {
  plat: DomPlatform;
  offFrac: number;
}

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Floater {
  active: boolean;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface RenderSnapshot {
  spikes: { id: number; x: number; y: number; w: number }[];
  boostPads: { id: number; x: number; y: number }[];
  checkpoints: { id: number; x: number; y: number }[];
  coins: { id: number; x: number; y: number; collected: boolean }[];
  crawlers: { id: number }[];
  drones: { id: number; isBoss?: boolean }[];
  goal: { x: number; y: number } | null;
}

const MAX_LIVES = 3;
const PARTICLE_POOL_SIZE = 28;
const FLOATER_POOL_SIZE = 6;

const TARGET_SHARDS = 8;
const TARGET_STOMPS = 4;
const TARGET_ACTIVATIONS = 2;

// Position helpers derived directly from live platform rects
const spikeRect = (s: Spike) => ({
  x: s.plat.x + s.plat.w * s.offFrac,
  y: s.plat.y,
  w: s.w,
});
const coinPos = (c: StarCoin) => ({
  x: c.plat.x + c.plat.w * c.offFrac,
  y: c.plat.y - 22,
});
const crawlerPos = (c: Crawler) => {
  const span = Math.max(10, c.plat.w - 36);
  return { x: c.plat.x + 18 + c.t * span, y: c.plat.y };
};
const dronePos = (d: Drone, time: number) => ({
  x: d.plat.x + d.plat.w / 2 + Math.sin(time * d.freq + d.phase) * d.amp,
  y: d.plat.y - (d.isBoss ? 78 : 86) + Math.sin(time * d.freq * 2 + d.phase) * 12,
});
const anchorPos = (a: { plat: DomPlatform; offFrac: number }) => ({
  x: a.plat.x + a.plat.w * a.offFrac,
  y: a.plat.y,
});

export function DomPlatformerGame() {
  const { mode, setMode, awardXp, unlockBadge } = useGame();

  // DOM refs for zero-React-rerender 60/120fps transform updates
  const worldLayerRef = useRef<HTMLDivElement | null>(null);
  const heroElRef = useRef<HTMLDivElement | null>(null);
  const heroInnerRef = useRef<HTMLDivElement | null>(null);
  const heroInteractRef = useRef<HTMLDivElement | null>(null);
  const ledgeGlowRef = useRef<HTMLDivElement | null>(null);
  const offscreenArrowRef = useRef<HTMLDivElement | null>(null);
  const offscreenTriRef = useRef<HTMLDivElement | null>(null);

  const coinElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const crawlerElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const droneElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const particleElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const floaterElsRef = useRef<(HTMLDivElement | null)[]>([]);

  const [docHeight, setDocHeight] = useState(3200);
  const [snapshot, setSnapshot] = useState<RenderSnapshot>({
    spikes: [],
    boostPads: [],
    checkpoints: [],
    coins: [],
    crawlers: [],
    drones: [],
    goal: null,
  });
  const [activeCheckpointId, setActiveCheckpointId] = useState<number | null>(null);
  const [coinsCollected, setCoinsCollected] = useState(0);
  const [totalCoins, setTotalCoins] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [stomps, setStomps] = useState(0);
  const [activations, setActivations] = useState(0);
  const [goalReached, setGoalReached] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [victoryTimeSec, setVictoryTimeSec] = useState(0);
  const [missionsOpen, setMissionsOpen] = useState(false);
  const [crashMsg, setCrashMsg] = useState<string | null>(null);
  const [standingLabel, setStandingLabel] = useState<string | null>(null);
  const [canClickUnderFeet, setCanClickUnderFeet] = useState(false);

  const simRef = useRef({
    px: 260,
    py: 260,
    vx: 0,
    vy: 0,
    facing: 1 as 1 | -1,
    grounded: false,
    groundedTime: 0,
    airFallTime: 0,
    standingPlat: null as DomPlatform | null,
    jumpsLeft: 2,
    coyoteTimer: 0,
    jumpBuffer: 0,
    dropThroughTimer: 0,
    dashTimer: 0,
    dashCooldown: 0,
    groundPounding: false,
    squashX: 1,
    squashY: 1,
    time: 0,
    runStartTime: 0,
    comboCount: 0,
    comboTimer: 0,
    docHeight: 3200,
    vw: 1280,
    vh: 800,
    keys: new Set<string>(),
    touch: { left: false, right: false },
    platforms: [] as DomPlatform[],
    coins: [] as StarCoin[],
    spikes: [] as Spike[],
    boostPads: [] as BoostPad[],
    crawlers: [] as Crawler[],
    drones: [] as Drone[],
    checkpoints: [] as Checkpoint[],
    goal: null as GoalBeacon | null,
    lastSafe: null as SafePoint | null,
    checkpoint: null as SafePoint | null,
    lives: MAX_LIVES,
    invuln: 0,
    respawnLock: 0,
    stomps: 0,
    activations: 0,
    activatedLabels: new Set<string>(),
    deaths: 0,
    shake: 0,
    cameraHold: 0,
    particles: Array.from({ length: PARTICLE_POOL_SIZE }, (): Particle => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.4,
      color: "#38bdf8",
      size: 4,
    })),
    particleCursor: 0,
    floaters: Array.from({ length: FLOATER_POOL_SIZE }, (): Floater => ({
      active: false,
      x: 0,
      y: 0,
      text: "",
      color: "#38bdf8",
      life: 0,
    })),
    floaterCursor: 0,
    lastAnimatedEl: null as HTMLElement | null,
    lastAnimTime: 0,
    initializedSpawn: false,
    activeCameraFollow: false,
  });

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 10) => {
    const sim = simRef.current;
    const n = Math.min(count, PARTICLE_POOL_SIZE);
    for (let i = 0; i < n; i++) {
      const idx = sim.particleCursor % PARTICLE_POOL_SIZE;
      sim.particleCursor++;
      const p = sim.particles[idx];
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const sp = 55 + Math.random() * 145;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(a) * sp;
      p.vy = Math.sin(a) * sp - 40;
      p.life = 0;
      p.maxLife = 0.32 + Math.random() * 0.22;
      p.color = color;
      p.size = 4 + Math.random() * 3;
      const el = particleElsRef.current[idx];
      if (el) {
        el.style.backgroundColor = color;
        el.style.width = `${p.size}px`;
        el.style.height = `${p.size}px`;
      }
    }
  }, []);

  const addFloater = useCallback((x: number, y: number, text: string, color: string) => {
    const sim = simRef.current;
    const idx = sim.floaterCursor % FLOATER_POOL_SIZE;
    sim.floaterCursor++;
    const f = sim.floaters[idx];
    f.active = true;
    f.x = x;
    f.y = y;
    f.text = text;
    f.color = color;
    f.life = 0;
    const el = floaterElsRef.current[idx];
    if (el) {
      el.textContent = text;
      el.style.color = color;
    }
  }, []);

  const bounceDomElement = (el: HTMLElement, heavy = false) => {
    const sim = simRef.current;
    const now = performance.now();
    if (sim.lastAnimatedEl === el && now - sim.lastAnimTime < 160) return;
    sim.lastAnimatedEl = el;
    sim.lastAnimTime = now;
    try {
      const dip = heavy ? 8 : 4;
      el.animate(
        [
          { transform: "translate3d(0, 0px, 0) scale(1)" },
          {
            transform: `translate3d(0, ${dip}px, 0) scale(${heavy ? 0.98 : 0.992})`,
          },
          { transform: "translate3d(0, 0px, 0) scale(1)" },
        ],
        { duration: heavy ? 260 : 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    } catch {
      // Web Animations API unavailable
    }
  };

  const syncSnapshot = useCallback(() => {
    const sim = simRef.current;
    setSnapshot({
      spikes: sim.spikes.map((s) => {
        const r = spikeRect(s);
        return { id: s.id, x: r.x, y: r.y, w: r.w };
      }),
      boostPads: sim.boostPads.map((b) => {
        const p = anchorPos(b);
        return { id: b.id, x: p.x, y: p.y };
      }),
      checkpoints: sim.checkpoints.map((cp) => {
        const p = anchorPos(cp);
        return { id: cp.id, x: p.x, y: p.y };
      }),
      coins: sim.coins.map((c) => {
        const p = coinPos(c);
        return { id: c.id, x: p.x, y: p.y, collected: c.collected };
      }),
      crawlers: sim.crawlers.map((c) => ({ id: c.id })),
      drones: sim.drones.map((d) => ({ id: d.id, isBoss: d.isBoss })),
      goal: sim.goal ? anchorPos(sim.goal) : null,
    });
  }, []);

  // -------------------------------------------------------------------------
  // DOM scanner: real cards/buttons/chips become one-way platforms.
  // -------------------------------------------------------------------------
  const scanDomPlatforms = useCallback(
    (placeLevel = false) => {
      if (typeof window === "undefined") return;
      const sim = simRef.current;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dh = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      sim.vw = vw;
      sim.vh = vh;
      sim.docHeight = dh;
      setDocHeight(dh);

      const candidates = document.querySelectorAll<HTMLElement>(
        "[data-platform], main a, main button, main .rounded-2xl, main .rounded-xl, main .rounded-lg, footer a"
      );

      const raw: DomPlatform[] = [];
      let nextId = 1;

      candidates.forEach((el) => {
        if (el.closest("[data-platformer-ignore]")) return;
        if (el.closest(".fixed")) return;
        const rect = el.getBoundingClientRect();
        if (rect.width < 46 || rect.height < 24) return;
        if (rect.width > vw * 0.9 && rect.height > 420) return;

        const docX = rect.left + scrollX;
        const docY = rect.top + scrollY;
        if (docY < 68) return;

        const duplicate = raw.some(
          (p) =>
            Math.abs(p.y - docY) < 7 &&
            Math.abs(p.x - docX) < 14 &&
            Math.abs(p.w - rect.width) < 24
        );
        if (duplicate) return;

        const tag = el.tagName.toLowerCase();
        const clickable =
          tag === "button" ||
          tag === "a" ||
          el.getAttribute("role") === "button" ||
          el.classList.contains("cursor-pointer");

        const rawText = (el.getAttribute("aria-label") || el.innerText || "")
          .trim()
          .split("\n")[0]
          .slice(0, 34);

        raw.push({
          id: nextId++,
          x: docX,
          y: docY,
          w: rect.width,
          h: rect.height,
          el,
          clickable,
          label: rawText || "Card Platform",
        });
      });

      raw.sort((a, b) => a.y - b.y);
      sim.platforms = raw;

      const byEl = new Map<HTMLElement, DomPlatform>();
      raw.forEach((p) => byEl.set(p.el, p));
      const rebind = <T extends { plat: DomPlatform }>(arr: T[]) =>
        arr.filter((o) => {
          const np = byEl.get(o.plat.el);
          if (np) o.plat = np;
          return o.plat.el.isConnected;
        });

      sim.spikes = rebind(sim.spikes);
      sim.boostPads = rebind(sim.boostPads);
      sim.crawlers = rebind(sim.crawlers);
      sim.drones = rebind(sim.drones);
      sim.checkpoints = rebind(sim.checkpoints);
      sim.coins = rebind(sim.coins);

      if (sim.goal) {
        const np = byEl.get(sim.goal.plat.el);
        if (np) sim.goal.plat = np;
      }
      if (sim.lastSafe) {
        const np = byEl.get(sim.lastSafe.plat.el);
        if (np) sim.lastSafe.plat = np;
      }
      if (sim.checkpoint) {
        const np = byEl.get(sim.checkpoint.plat.el);
        if (np) sim.checkpoint.plat = np;
      }
      if (sim.standingPlat) {
        sim.standingPlat = byEl.get(sim.standingPlat.el) || null;
      }

      if (!placeLevel || raw.length === 0) {
        syncSnapshot();
        return;
      }

      // ---- Spawn platform: first nicely visible card ----
      const spawnPlat =
        raw.find(
          (p) =>
            p.y > scrollY + 110 &&
            p.y < scrollY + vh * 0.78 &&
            p.w >= 90
        ) || raw[0];

      if (!sim.initializedSpawn) {
        sim.px = spawnPlat.x + Math.min(80, spawnPlat.w / 2);
        sim.py = spawnPlat.y - 40;
        sim.vx = 0;
        sim.vy = 0;
        sim.runStartTime = performance.now();
        sim.initializedSpawn = true;
      }

      const spawnAnchor: SafePoint = {
        plat: spawnPlat,
        offFrac: Math.min(0.9, Math.max(0.1, (sim.px - spawnPlat.x) / spawnPlat.w)),
      };
      sim.lastSafe = { ...spawnAnchor };
      sim.checkpoint = { ...spawnAnchor };
      sim.lives = MAX_LIVES;
      setLives(MAX_LIVES);
      setActiveCheckpointId(null);

      // ---- Final Goal Beacon on a wide card near the bottom of the page ----
      const bottomCandidates = raw.filter((p) => p.w >= 140 && p.y > dh * 0.78);
      const goalPlat =
        bottomCandidates[Math.floor(bottomCandidates.length * 0.5)] ||
        raw[raw.length - 1];
      sim.goal = goalPlat
        ? { plat: goalPlat, offFrac: 0.5, reached: false }
        : null;
      setGoalReached(false);
      setShowVictory(false);

      // ---- Data Shards (Coins) ----
      const coins: StarCoin[] = [];
      let lastCoinY = -999;
      let lastCoinX = -999;
      let cid = 1;
      for (const p of raw) {
        if (p === goalPlat) continue;
        if (coins.length >= 24) break;
        const cx = p.x + p.w * 0.5;
        const cy = p.y - 22;
        if (
          Math.abs(cy - lastCoinY) > 65 ||
          (Math.abs(cy - lastCoinY) > 12 && Math.abs(cx - lastCoinX) > 170)
        ) {
          coins.push({ id: cid++, plat: p, offFrac: 0.5, collected: false });
          lastCoinY = cy;
          lastCoinX = cx;
        }
      }
      sim.coins = coins;
      setTotalCoins(coins.length);
      setCoinsCollected(0);

      // ---- Obstacles, Boost Pads & Checkpoints ----
      const spikes: Spike[] = [];
      const boostPads: BoostPad[] = [];
      const crawlers: Crawler[] = [];
      const drones: Drone[] = [];
      const checkpoints: Checkpoint[] = [];
      const safeY = spawnPlat.y + 120;
      let lastCpY = spawnPlat.y;
      let lastBoostY = spawnPlat.y;
      let idx = 0;
      let oid = 1;

      for (const p of raw) {
        if (p === spawnPlat || p === goalPlat || p.y < safeY) continue;
        idx++;

        // Checkpoint flag roughly every ~850px
        if (p.y - lastCpY > 850 && p.w >= 120) {
          checkpoints.push({ id: oid++, plat: p, offFrac: 0.16, active: false });
          lastCpY = p.y;
          continue;
        }

        // Boost Pad roughly every ~550px so player can launch UP or clear gaps!
        if (p.y - lastBoostY > 520 && p.w >= 130 && boostPads.length < 12) {
          boostPads.push({ id: oid++, plat: p, offFrac: 0.14, cooldown: 0 });
          lastBoostY = p.y;
        }

        if (p.w >= 190 && idx % 3 === 1 && spikes.length < 18) {
          const w = Math.min(64, Math.max(36, p.w * 0.18));
          spikes.push({
            id: oid++,
            plat: p,
            offFrac: 0.62 + (idx % 3) * 0.06,
            w,
          });
        } else if (p.w >= 210 && idx % 3 === 2 && crawlers.length < 16) {
          crawlers.push({
            id: oid++,
            plat: p,
            t: (idx * 0.37) % 1,
            dir: idx % 2 === 0 ? 1 : -1,
            speed: 52 + (idx % 4) * 14,
            alive: true,
            respawnTimer: 0,
          });
        }

        if (p.w >= 150 && idx % 5 === 0 && drones.length < 10) {
          drones.push({
            id: oid++,
            plat: p,
            amp: Math.min(120, p.w * 0.35),
            phase: idx * 1.7,
            freq: 1.25 + (idx % 3) * 0.35,
            alive: true,
            respawnTimer: 0,
          });
        }
      }

      // Guard the Final Goal Beacon with a Boss Drone!
      if (goalPlat) {
        drones.push({
          id: oid++,
          plat: goalPlat,
          amp: Math.min(130, goalPlat.w * 0.38),
          phase: 0,
          freq: 2.1,
          alive: true,
          respawnTimer: 0,
          isBoss: true,
        });
      }

      sim.spikes = spikes;
      sim.boostPads = boostPads;
      sim.crawlers = crawlers;
      sim.drones = drones;
      sim.checkpoints = checkpoints;
      syncSnapshot();
    },
    [syncSnapshot]
  );

  // Explicit Summon only (user clicked Summon button — NEVER triggered accidentally on WASD!)
  const summonToViewport = useCallback(() => {
    scanDomPlatforms(false);
    const sim = simRef.current;
    const sy = window.scrollY;
    const vh = window.innerHeight;
    const target =
      sim.platforms.find(
        (p) => p.y > sy + 115 && p.y < sy + vh * 0.72 && p.w >= 70
      ) || sim.platforms[0];

    if (target) {
      sim.px = target.x + target.w / 2;
      sim.py = target.y - 45;
      sim.lastSafe = { plat: target, offFrac: 0.5 };
      spawnBurst(sim.px, sim.py, "#38bdf8", 14);
      addFloater(sim.px, sim.py - 28, "SUMMONED!", "#38bdf8");
    } else {
      sim.px = window.innerWidth / 2;
      sim.py = sy + 200;
    }
    sim.vx = 0;
    sim.vy = 0;
    sim.airFallTime = 0;
    sim.groundPounding = false;
    sim.invuln = 1;
  }, [scanDomPlatforms, spawnBurst, addFloater]);

  const registerActivation = useCallback(
    (label: string) => {
      const sim = simRef.current;
      if (!sim.activatedLabels.has(label)) {
        sim.activatedLabels.add(label);
        sim.activations = sim.activatedLabels.size;
        setActivations(sim.activations);
      }
    },
    []
  );

  const triggerJump = useCallback(() => {
    const sim = simRef.current;
    if (sim.grounded && sim.keys.has("s")) {
      sim.dropThroughTimer = 0.22;
      sim.grounded = false;
      sim.py += 10;
      sim.vy = 140;
      return;
    }
    sim.jumpBuffer = 0.13;
    sim.activeCameraFollow = true;
  }, []);

  const triggerDown = useCallback(() => {
    const sim = simRef.current;
    sim.activeCameraFollow = true;
    if (!sim.grounded && !sim.groundPounding) {
      sim.groundPounding = true;
      sim.vx *= 0.25;
      sim.vy = 920;
      sim.squashX = 0.76;
      sim.squashY = 1.32;
    } else if (sim.grounded) {
      sim.dropThroughTimer = 0.22;
      sim.grounded = false;
      sim.py += 8;
      sim.vy = 130;
    }
  }, []);

  const triggerDash = useCallback(() => {
    const sim = simRef.current;
    if (sim.dashCooldown > 0) return;
    sim.dashTimer = 0.16;
    sim.dashCooldown = 0.55;
    sim.vy = 0;
    sim.vx = sim.facing * 680;
    sim.squashX = 1.32;
    sim.squashY = 0.76;
    sim.activeCameraFollow = true;
    spawnBurst(sim.px, sim.py - 14, "#38bdf8", 10);
  }, [spawnBurst]);

  const triggerActivateCard = useCallback(() => {
    const sim = simRef.current;
    const plat = sim.standingPlat;
    if (plat && plat.clickable) {
      bounceDomElement(plat.el, true);
      spawnBurst(sim.px, sim.py, "#34d399", 12);
      addFloater(sim.px, sim.py - 34, "NODE ACTIVATED!", "#34d399");
      registerActivation(plat.label);
      awardXp(`plat-click:${plat.label}`, 15, `Activated: ${plat.label}`);
      plat.el.click();
    }
  }, [awardXp, spawnBurst, addFloater, registerActivation]);

  const resetLevel = useCallback(() => {
    const sim = simRef.current;
    sim.initializedSpawn = false;
    sim.stomps = 0;
    sim.activations = 0;
    sim.activatedLabels.clear();
    sim.comboCount = 0;
    sim.airFallTime = 0;
    setStomps(0);
    setActivations(0);
    setGoalReached(false);
    setShowVictory(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => scanDomPlatforms(true), 220);
  }, [scanDomPlatforms]);

  // Event-driven DOM rescans
  useEffect(() => {
    if (mode !== "platformer") return;
    simRef.current.initializedSpawn = false;

    const initTimer = setTimeout(() => scanDomPlatforms(true), 120);
    const settleTimer = setTimeout(() => scanDomPlatforms(false), 750);

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRescan = (delay = 220) => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => scanDomPlatforms(false), delay);
    };

    const onResize = () => scheduleRescan(180);
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-platformer-ignore]")) return;
      scheduleRescan(260);
    };

    let lastMainHeight = 0;
    const mainEl = document.querySelector("main");
    let ro: ResizeObserver | null = null;
    if (mainEl && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver((entries) => {
        const h = entries[0]?.contentRect.height ?? 0;
        if (Math.abs(h - lastMainHeight) > 8) {
          lastMainHeight = h;
          scheduleRescan(240);
        }
      });
      ro.observe(mainEl);
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("click", onDocClick);
    return () => {
      clearTimeout(initTimer);
      clearTimeout(settleTimer);
      if (debounceTimer) clearTimeout(debounceTimer);
      ro?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onDocClick);
    };
  }, [mode, scanDomPlatforms]);

  // Keyboard controls (NEVER silently teleports hero!)
  useEffect(() => {
    if (mode !== "platformer") return;

    const shouldIgnoreKeys = () => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return true;
      }
      return Boolean(document.querySelector(".fixed.inset-0.z-50"));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (shouldIgnoreKeys()) return;
      const key = e.key.toLowerCase();
      if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        e.preventDefault();
      }

      const sim = simRef.current;

      if (key === "w" || key === "arrowup" || key === " ") {
        if (!sim.keys.has(key)) triggerJump();
      } else if (key === "shift") {
        triggerDash();
      } else if (key === "e" || key === "enter") {
        triggerActivateCard();
      } else if (key === "s" || key === "arrowdown") {
        if (!sim.keys.has(key)) triggerDown();
      }

      if (
        ["a", "d", "w", "s", " ", "arrowleft", "arrowright", "arrowup", "arrowdown"].includes(key)
      ) {
        sim.keys.add(key);
        sim.activeCameraFollow = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const sim = simRef.current;
      sim.keys.delete(key);
      if ((key === "w" || key === "arrowup" || key === " ") && sim.vy < -220) {
        sim.vy *= 0.52;
      }
    };

    const onManualScrollInput = () => {
      simRef.current.activeCameraFollow = false;
    };

    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("wheel", onManualScrollInput, { passive: true });
    window.addEventListener("touchmove", onManualScrollInput, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("wheel", onManualScrollInput);
      window.removeEventListener("touchmove", onManualScrollInput);
    };
  }, [mode, triggerActivateCard, triggerDash, triggerJump, triggerDown]);

  // =========================================================================
  // MAIN PHYSICS + DIRECT-DOM TRANSFORM LOOP
  // =========================================================================
  useEffect(() => {
    if (mode !== "platformer") return;

    let animId = 0;
    let lastTime = performance.now();
    let uiLabelSync = 0;
    let crashTimeout: ReturnType<typeof setTimeout> | null = null;

    const showCrash = (msg: string) => {
      setCrashMsg(msg);
      if (crashTimeout) clearTimeout(crashTimeout);
      crashTimeout = setTimeout(() => setCrashMsg(null), 1800);
    };

    const respawnAt = (anchor: SafePoint | null) => {
      const sim = simRef.current;
      if (!anchor) {
        summonToViewport();
        return;
      }
      const pos = anchorPos(anchor);
      sim.px = pos.x;
      sim.py = pos.y - 2;
      sim.vx = 0;
      sim.vy = 0;
      sim.airFallTime = 0;
      sim.grounded = false;
      sim.groundPounding = false;
      sim.dashTimer = 0;
      sim.invuln = 1.6;
      sim.squashX = 0.72;
      sim.squashY = 1.32;
      spawnBurst(pos.x, pos.y - 16, "#38bdf8", 16);
      addFloater(pos.x, pos.y - 46, "REVIVED!", "#38bdf8");
      sim.cameraHold = 0.75;
      sim.activeCameraFollow = true;
      window.scrollTo({
        top: Math.max(0, pos.y - sim.vh * 0.5),
        behavior: "smooth",
      });
    };

    const loseLife = (cause: "hit" | "fall", hx = 0) => {
      const sim = simRef.current;
      if (sim.respawnLock > 0) return;
      if (cause === "hit" && sim.invuln > 0) return;

      sim.lives -= 1;
      sim.shake = 8;
      sim.comboCount = 0;
      spawnBurst(sim.px, sim.py - 16, "#f43f5e", 14);

      if (sim.lives <= 0) {
        sim.deaths += 1;
        sim.lives = MAX_LIVES;
        sim.respawnLock = 0.5;
        showCrash("SYSTEM CRASH — rebooting at last checkpoint");
        respawnAt(sim.checkpoint || sim.lastSafe);
      } else if (cause === "fall") {
        sim.respawnLock = 0.5;
        showCrash("Fell off the page! Reviving…");
        respawnAt(sim.lastSafe || sim.checkpoint);
      } else {
        const away = Math.sign(sim.px - hx) || -sim.facing;
        sim.vx = away * 380;
        sim.vy = -430;
        sim.invuln = 1.3;
        sim.groundPounding = false;
        sim.grounded = false;
        addFloater(sim.px, sim.py - 40, "-1 ♥", "#fb7185");
      }
      setLives(sim.lives);
    };

    const registerStomp = (x: number, y: number, label: string) => {
      const sim = simRef.current;
      sim.stomps += 1;
      setStomps(sim.stomps);
      sim.vy = -520;
      sim.jumpsLeft = 1;
      sim.groundPounding = false;
      sim.airFallTime = 0;
      sim.squashX = 1.3;
      sim.squashY = 0.75;
      spawnBurst(x, y, "#a3e635", 14);
      addFloater(x, y - 22, `${label} SQUASHED! +5`, "#bef264");
      awardXp(`quiet:stomp-${sim.stomps}`, 5, `Squashed ${label}`);
      if (sim.stomps === TARGET_STOMPS) {
        unlockBadge("chaos_slayer");
        awardXp("mission:stomps", 30, "Mission Complete: Chaos Eliminated!");
      }
    };

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;

      const sim = simRef.current;
      sim.time += dt;
      const vw = sim.vw;
      const vh = sim.vh;

      // ---- Timers ----
      if (sim.coyoteTimer > 0) sim.coyoteTimer -= dt;
      if (sim.jumpBuffer > 0) sim.jumpBuffer -= dt;
      if (sim.dropThroughTimer > 0) sim.dropThroughTimer -= dt;
      if (sim.dashCooldown > 0) sim.dashCooldown -= dt;
      if (sim.invuln > 0) sim.invuln -= dt;
      if (sim.respawnLock > 0) sim.respawnLock -= dt;
      if (sim.cameraHold > 0) sim.cameraHold -= dt;
      if (sim.comboTimer > 0) {
        sim.comboTimer -= dt;
        if (sim.comboTimer <= 0) sim.comboCount = 0;
      }
      if (sim.shake > 0) sim.shake = Math.max(0, sim.shake - dt * 32);

      sim.squashX += (1 - sim.squashX) * Math.min(1, dt * 16);
      sim.squashY += (1 - sim.squashY) * Math.min(1, dt * 16);

      // ---- Horizontal movement ----
      let moveDir = 0;
      if (sim.keys.has("a") || sim.keys.has("arrowleft") || sim.touch.left) moveDir -= 1;
      if (sim.keys.has("d") || sim.keys.has("arrowright") || sim.touch.right) moveDir += 1;

      if (sim.dashTimer > 0) {
        sim.dashTimer -= dt;
      } else if (!sim.groundPounding) {
        const maxRun = 360;
        const accel = sim.grounded ? 2600 : 1750;
        const friction = sim.grounded ? 2400 : 650;
        if (moveDir !== 0) {
          sim.facing = moveDir > 0 ? 1 : -1;
          sim.vx += moveDir * accel * dt;
          if (Math.abs(sim.vx) > maxRun) sim.vx = Math.sign(sim.vx) * maxRun;
        } else if (Math.abs(sim.vx) <= friction * dt) {
          sim.vx = 0;
        } else {
          sim.vx -= Math.sign(sim.vx) * friction * dt;
        }
        const grav = sim.vy > 0 ? 1950 : 1620;
        sim.vy = Math.min(980, sim.vy + grav * dt);
      }

      // ---- Jump / Double jump ----
      if (sim.jumpBuffer > 0) {
        if (sim.coyoteTimer > 0) {
          sim.vy = -650;
          sim.grounded = false;
          sim.coyoteTimer = 0;
          sim.jumpBuffer = 0;
          sim.jumpsLeft = 1;
          sim.groundPounding = false;
          sim.squashX = 0.8;
          sim.squashY = 1.24;
          spawnBurst(sim.px, sim.py, "#38bdf8", 7);
        } else if (sim.jumpsLeft > 0) {
          sim.vy = -600;
          sim.jumpsLeft -= 1;
          sim.jumpBuffer = 0;
          sim.groundPounding = false;
          sim.squashX = 0.82;
          sim.squashY = 1.22;
          spawnBurst(sim.px, sim.py, "#a78bfa", 10);
          addFloater(sim.px, sim.py - 12, "2X JUMP!", "#c4b5fd");
        }
      }

      // ---- Integrate ----
      const prevY = sim.py;
      sim.px += sim.vx * dt;
      sim.py += sim.vy * dt;
      if (sim.px < 24) {
        sim.px = 24;
        sim.vx = 0;
      } else if (sim.px > vw - 24) {
        sim.px = vw - 24;
        sim.vx = 0;
      }

      const scrollY = window.scrollY;
      const viewTop = scrollY - 140;
      const viewBottom = scrollY + vh + 140;

      // ---- Boost Pads ----
      for (const b of sim.boostPads) {
        if (b.cooldown > 0) {
          b.cooldown -= dt;
          continue;
        }
        const pos = anchorPos(b);
        if (Math.abs(sim.px - pos.x) < 26 && Math.abs(sim.py - pos.y) < 16 && sim.vy >= -40) {
          b.cooldown = 0.45;
          sim.vy = -960;
          sim.grounded = false;
          sim.jumpsLeft = 1;
          sim.airFallTime = 0;
          sim.groundPounding = false;
          sim.squashX = 0.72;
          sim.squashY = 1.38;
          bounceDomElement(b.plat.el, false);
          spawnBurst(pos.x, pos.y - 6, "#22d3ee", 14);
          addFloater(pos.x, pos.y - 26, "BOOST ▲", "#22d3ee");
        }
      }

      // ---- Crawlers ----
      for (const c of sim.crawlers) {
        const el = crawlerElsRef.current.get(c.id);
        if (!c.alive) {
          c.respawnTimer -= dt;
          if (c.respawnTimer <= 0) {
            c.alive = true;
            c.t = 0.5;
            if (el) el.style.opacity = "1";
          } else if (el && el.style.opacity !== "0") {
            el.style.opacity = "0";
          }
          continue;
        }
        const span = Math.max(10, c.plat.w - 36);
        c.t += (c.dir * c.speed * dt) / span;
        if (c.t > 1) {
          c.t = 1;
          c.dir = -1;
        } else if (c.t < 0) {
          c.t = 0;
          c.dir = 1;
        }
        const pos = crawlerPos(c);
        if (el && pos.y > viewTop && pos.y < viewBottom) {
          el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scaleX(${c.dir})`;
        }
        if (Math.abs(sim.px - pos.x) < 20 && sim.py > pos.y - 24 && sim.py - 30 < pos.y) {
          const fromAbove = (sim.vy > 0 && prevY <= pos.y - 12) || sim.groundPounding;
          if (fromAbove) {
            c.alive = false;
            c.respawnTimer = 9;
            if (el) el.style.opacity = "0";
            registerStomp(pos.x, pos.y - 10, "SCOPE CREEP");
          } else if (sim.respawnLock <= 0) {
            loseLife("hit", pos.x);
          }
        }
      }

      // ---- Drones ----
      for (const d of sim.drones) {
        const el = droneElsRef.current.get(d.id);
        if (!d.alive) {
          d.respawnTimer -= dt;
          if (d.respawnTimer <= 0) {
            d.alive = true;
            if (el) el.style.opacity = "1";
          } else if (el && el.style.opacity !== "0") {
            el.style.opacity = "0";
          }
          continue;
        }
        const pos = dronePos(d, sim.time);
        if (el && pos.y > viewTop && pos.y < viewBottom) {
          el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        }
        const hitRadius = d.isBoss ? 28 : 24;
        if (Math.hypot(sim.px - pos.x, sim.py - 17 - pos.y) < hitRadius) {
          const fromAbove = sim.vy > 0 && prevY - 10 < pos.y;
          if (fromAbove) {
            d.alive = false;
            d.respawnTimer = d.isBoss ? 14 : 9;
            if (el) el.style.opacity = "0";
            registerStomp(pos.x, pos.y, d.isBoss ? "BOSS DRONE" : "SPAM DRONE");
          } else if (sim.respawnLock <= 0) {
            loseLife("hit", pos.x);
          }
        }
      }

      // ---- Spikes ----
      if (sim.respawnLock <= 0) {
        for (const s of sim.spikes) {
          const r = spikeRect(s);
          if (
            sim.px + 8 > r.x &&
            sim.px - 8 < r.x + r.w &&
            sim.py > r.y - 12 &&
            sim.py - 30 < r.y
          ) {
            loseLife("hit", r.x + r.w / 2);
            break;
          }
        }
      }

      // ---- One-way platform landing ----
      let landedOn: DomPlatform | null = null;
      if (sim.vy >= 0 && sim.dropThroughTimer <= 0) {
        for (const p of sim.platforms) {
          if (sim.px + 11 < p.x + 4 || sim.px - 11 > p.x + p.w - 4) continue;
          if (prevY <= p.y + 10 && sim.py >= p.y - 1) {
            landedOn = p;
            break;
          }
        }
      }

      if (landedOn) {
        const impactSpeed = sim.vy;
        const wasPound = sim.groundPounding;
        sim.py = landedOn.y;
        sim.vy = 0;
        sim.grounded = true;
        sim.airFallTime = 0;
        sim.coyoteTimer = 0.11;
        sim.jumpsLeft = 2;
        sim.groundPounding = false;

        if (impactSpeed > 130) {
          sim.squashX = wasPound ? 1.42 : 1.24;
          sim.squashY = wasPound ? 0.66 : 0.8;
          bounceDomElement(landedOn.el, wasPound);
          spawnBurst(
            sim.px,
            sim.py,
            wasPound ? "#fbbf24" : "#38bdf8",
            wasPound ? 14 : 6
          );
          if (wasPound && landedOn.clickable) {
            addFloater(sim.px, sim.py - 32, "SLAM ACTIVATED!", "#fbbf24");
            registerActivation(landedOn.label);
            awardXp(`slam:${landedOn.label}`, 15, `Slam-Activated: ${landedOn.label}`);
            landedOn.el.click();
          }
        }
        sim.standingPlat = landedOn;
      } else {
        sim.grounded = false;
        sim.standingPlat = null;
        if (sim.vy > 180) {
          sim.airFallTime += dt;
        } else {
          sim.airFallTime = 0;
        }
      }

      // ---- Safe footing tracking for revives ----
      if (sim.grounded && sim.standingPlat) {
        sim.groundedTime += dt;
        if (sim.groundedTime > 0.2 && sim.invuln <= 0) {
          const sp = sim.standingPlat;
          const risky = sim.spikes.some((s) => {
            if (s.plat !== sp) return false;
            const r = spikeRect(s);
            return Math.abs(r.x + r.w / 2 - sim.px) < r.w / 2 + 40;
          });
          if (!risky) {
            sim.lastSafe = {
              plat: sp,
              offFrac: Math.min(0.92, Math.max(0.08, (sim.px - sp.x) / sp.w)),
            };
          }
        }
      } else {
        sim.groundedTime = 0;
      }

      // ---- Checkpoints ----
      for (const cp of sim.checkpoints) {
        if (cp.active) continue;
        const pos = anchorPos(cp);
        if (Math.abs(sim.px - pos.x) < 26 && Math.abs(sim.py - pos.y) < 46) {
          sim.checkpoints.forEach((o) => (o.active = false));
          cp.active = true;
          setActiveCheckpointId(cp.id);
          sim.checkpoint = { plat: cp.plat, offFrac: cp.offFrac };
          sim.lives = Math.min(MAX_LIVES, sim.lives + 1);
          setLives(sim.lives);
          spawnBurst(pos.x, pos.y - 24, "#34d399", 14);
          addFloater(pos.x, pos.y - 48, "CHECKPOINT SAVED! +1 ♥", "#34d399");
          awardXp(`checkpoint:${cp.id}`, 15, "Checkpoint Saved");
        }
      }

      // ---- Final Goal Beacon ----
      if (sim.goal && !sim.goal.reached) {
        const gpos = anchorPos(sim.goal);
        if (Math.abs(sim.px - gpos.x) < 34 && Math.abs(sim.py - gpos.y) < 56) {
          sim.goal.reached = true;
          setGoalReached(true);
          setVictoryTimeSec(
            Math.max(1, Math.round((performance.now() - sim.runStartTime) / 1000))
          );
          setShowVictory(true);
          spawnBurst(gpos.x, gpos.y - 26, "#34d399", 24);
          addFloater(gpos.x, gpos.y - 54, "CORE REACHED! +50 XP", "#34d399");
          awardXp("mission:core-beacon", 50, "Reached the Transmission Core!");
          unlockBadge("full_clear");
        }
      }

      // ---- Smart Fall-off-the-page revive (NEVER triggers mid-normal descent!) ----
      const fellOffBottom = sim.py > sim.docHeight + 35;
      const longVoidFall =
        sim.airFallTime > 1.45 &&
        sim.py > (sim.lastSafe ? anchorPos(sim.lastSafe).y : 0) + 1200 &&
        !sim.platforms.some((p) => p.y > sim.py - 20 && p.y < sim.py + 450);

      if (!sim.grounded && sim.respawnLock <= 0 && (fellOffBottom || longVoidFall)) {
        loseLife("fall");
      }

      // ---- Coins (Data Shards with Combo!) ----
      for (const coin of sim.coins) {
        if (coin.collected) continue;
        const pos = coinPos(coin);
        if (Math.hypot(sim.px - pos.x, sim.py - 16 - pos.y) < 28) {
          coin.collected = true;
          const el = coinElsRef.current.get(coin.id);
          if (el) el.style.display = "none";
          sim.comboCount += 1;
          sim.comboTimer = 3.5;
          const totalPicked = sim.coins.filter((c) => c.collected).length;
          setCoinsCollected(totalPicked);
          spawnBurst(pos.x, pos.y, "#fde047", 10);
          const comboText =
            sim.comboCount >= 2 ? `★ ${sim.comboCount}x COMBO!` : "★ +10 XP";
          addFloater(pos.x, pos.y - 10, comboText, "#fde047");
          awardXp(`coin:${coin.id}`, 10, `Data Shard (${totalPicked}/${sim.coins.length})`);
          if (totalPicked === TARGET_SHARDS) {
            unlockBadge("crystal_hunter");
            awardXp("mission:shards", 25, "Mission Complete: Data Shards Secured!");
          }
        }
      }

      // ---- Camera follow (smoothly tracks hero when actively playing) ----
      if (sim.activeCameraFollow && sim.cameraHold <= 0) {
        const charScreenY = sim.py - scrollY;
        const upperZone = vh * 0.24;
        const lowerZone = vh * 0.72;
        if (charScreenY > lowerZone) {
          window.scrollBy({
            top: (charScreenY - lowerZone) * Math.min(1, dt * 9),
            behavior: "instant" as ScrollBehavior,
          });
        } else if (charScreenY < upperZone && scrollY > 0) {
          window.scrollBy({
            top: (charScreenY - upperZone) * Math.min(1, dt * 9),
            behavior: "instant" as ScrollBehavior,
          });
        }
      }

      // ---- Update Hero DOM element ----
      if (heroElRef.current) {
        const shakeX = sim.shake > 0 ? (Math.random() - 0.5) * sim.shake : 0;
        const shakeY = sim.shake > 0 ? (Math.random() - 0.5) * sim.shake : 0;
        heroElRef.current.style.transform = `translate3d(${sim.px + shakeX}px, ${sim.py + shakeY}px, 0)`;
        const blinkHidden = sim.invuln > 0 && Math.floor(sim.time * 18) % 2 === 0;
        heroElRef.current.style.opacity = blinkHidden ? "0.18" : "1";
      }
      if (heroInnerRef.current) {
        heroInnerRef.current.style.transform = `scale(${sim.squashX * sim.facing}, ${sim.squashY})`;
      }
      if (heroInteractRef.current) {
        heroInteractRef.current.style.opacity = sim.standingPlat?.clickable ? "1" : "0";
      }

      // ---- Update Ledge Glow ----
      if (ledgeGlowRef.current) {
        const sp = sim.standingPlat;
        if (sp) {
          ledgeGlowRef.current.style.opacity = "1";
          ledgeGlowRef.current.style.transform = `translate3d(${sp.x + 8}px, ${sp.y - 1}px, 0)`;
          ledgeGlowRef.current.style.width = `${Math.max(12, sp.w - 16)}px`;
          ledgeGlowRef.current.style.backgroundColor = sp.clickable ? "#34d399" : "#38bdf8";
          ledgeGlowRef.current.style.boxShadow = sp.clickable
            ? "0 0 10px #34d399"
            : "0 0 10px #38bdf8";
        } else {
          ledgeGlowRef.current.style.opacity = "0";
        }
      }

      // ---- Update Pooled Particles ----
      for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
        const p = sim.particles[i];
        const el = particleElsRef.current[i];
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          if (el) el.style.opacity = "0";
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 420 * dt;
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
          el.style.opacity = `${Math.max(0, 1 - p.life / p.maxLife)}`;
        }
      }

      // ---- Update Pooled Floaters ----
      for (let i = 0; i < FLOATER_POOL_SIZE; i++) {
        const f = sim.floaters[i];
        const el = floaterElsRef.current[i];
        if (!f.active) continue;
        f.life += dt;
        if (f.life >= 1.05) {
          f.active = false;
          if (el) el.style.opacity = "0";
          continue;
        }
        f.y -= 34 * dt;
        if (el) {
          el.style.transform = `translate3d(${f.x}px, ${f.y}px, 0) translateX(-50%)`;
          el.style.opacity = `${Math.max(0, 1 - f.life / 1.05)}`;
        }
      }

      // ---- Update Off-screen Indicator ----
      if (offscreenArrowRef.current && offscreenTriRef.current) {
        const heroScreenY = sim.py - scrollY;
        if (heroScreenY < 68 || heroScreenY > vh + 12) {
          const above = heroScreenY < 68;
          const ax = Math.min(vw - 36, Math.max(36, sim.px - window.scrollX));
          const ay = above ? 76 : vh - 92;
          offscreenArrowRef.current.style.opacity = "1";
          offscreenArrowRef.current.style.transform = `translate3d(${ax}px, ${ay}px, 0) translateX(-50%)`;
          offscreenTriRef.current.style.transform = above ? "rotate(0deg)" : "rotate(180deg)";
        } else {
          offscreenArrowRef.current.style.opacity = "0";
        }
      }

      uiLabelSync += dt;
      if (uiLabelSync >= 0.14) {
        uiLabelSync = 0;
        setStandingLabel(sim.standingPlat?.label || null);
        setCanClickUnderFeet(Boolean(sim.standingPlat?.clickable));
      }
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      if (crashTimeout) clearTimeout(crashTimeout);
    };
  }, [mode, awardXp, unlockBadge, summonToViewport, spawnBurst, addFloater, registerActivation]);

  if (mode !== "platformer") return null;

  // Mission checklist computation
  const missions = [
    {
      id: "shards",
      title: `Collect ${TARGET_SHARDS} Data Shards`,
      progress: `${Math.min(coinsCollected, TARGET_SHARDS)}/${TARGET_SHARDS}`,
      done: coinsCollected >= TARGET_SHARDS,
      hint: "Jump across cards to grab golden shards (chain them for Combos!)",
    },
    {
      id: "stomps",
      title: `Squash ${TARGET_STOMPS} Bugs or Drones`,
      progress: `${Math.min(stomps, TARGET_STOMPS)}/${TARGET_STOMPS}`,
      done: stomps >= TARGET_STOMPS,
      hint: "Land on top of Scope Creep crawlers or Spam Drones (or Slam with S)",
    },
    {
      id: "nodes",
      title: `Activate ${TARGET_ACTIVATIONS} Portfolio Nodes`,
      progress: `${Math.min(activations, TARGET_ACTIVATIONS)}/${TARGET_ACTIVATIONS}`,
      done: activations >= TARGET_ACTIVATIONS,
      hint: "Stand on any glowing button/card and press E (or Slam with S)",
    },
    {
      id: "core",
      title: "Reach the Core Beacon",
      progress: goalReached ? "1/1" : "0/1",
      done: goalReached,
      hint: "Descend to the bottom Contact section & touch the emerald Core Beacon ↓",
    },
  ];
  const completedMissions = missions.filter((m) => m.done).length;
  const nextMission = missions.find((m) => !m.done) || null;
  const rankGrade =
    completedMissions === 4 && lives === MAX_LIVES
      ? "S+"
      : completedMissions >= 3
      ? "A"
      : "B";

  return (
    <>
      {/* DOCUMENT-SPACE WORLD LAYER (position: absolute — ZERO scroll lag!) */}
      <div
        ref={worldLayerRef}
        data-platformer-ignore
        className="pointer-events-none select-none absolute top-0 left-0 w-full z-40 overflow-hidden"
        style={{ height: docHeight }}
      >
        {/* Active Ledge Glow */}
        <div
          ref={ledgeGlowRef}
          className="absolute top-0 left-0 h-[3px] rounded-full will-change-transform"
          style={{ opacity: 0 }}
        />

        {/* Cyan Launch / Boost Pads */}
        {snapshot.boostPads.map((b) => (
          <div
            key={b.id}
            className="absolute top-0 left-0"
            style={{ transform: `translate3d(${b.x}px, ${b.y}px, 0)` }}
          >
            <svg
              width="44"
              height="24"
              viewBox="-22 -22 44 24"
              className="overflow-visible -translate-x-[22px] -translate-y-[22px] animate-plat-pulse"
            >
              <rect
                x="-18"
                y="-5"
                width="36"
                height="5"
                rx="2.5"
                fill="#06b6d4"
                stroke="#a5f3fc"
                strokeWidth="1"
              />
              <path
                d="M-6 -9 L0 -15 L6 -9 M-4 -14 L0 -18 L4 -14"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ))}

        {/* Checkpoint Flags */}
        {snapshot.checkpoints.map((cp) => {
          const active = activeCheckpointId === cp.id;
          return (
            <div
              key={cp.id}
              className="absolute top-0 left-0"
              style={{ transform: `translate3d(${cp.x}px, ${cp.y}px, 0)` }}
            >
              <svg
                width="48"
                height="56"
                viewBox="-16 -52 48 56"
                className="overflow-visible -translate-x-[16px] -translate-y-[52px]"
              >
                {active && (
                  <ellipse cx="0" cy="0" rx="16" ry="4.5" fill="rgba(52,211,153,0.3)" />
                )}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-38"
                  stroke={active ? "#a7f3d0" : "#94a3b8"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M1 -38 Q11 -35 21 -31 L1 -24 Z"
                  fill={active ? "#10b981" : "#475569"}
                />
                <text
                  x="4"
                  y="-43"
                  textAnchor="middle"
                  fill={active ? "#6ee7b7" : "#94a3b8"}
                  fontSize="7"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {active ? "SAVED" : "CHECKPOINT"}
                </text>
              </svg>
            </div>
          );
        })}

        {/* Final Goal Transmission Core Beacon */}
        {snapshot.goal && (
          <div
            className="absolute top-0 left-0"
            style={{
              transform: `translate3d(${snapshot.goal.x}px, ${snapshot.goal.y}px, 0)`,
            }}
          >
            <svg
              width="76"
              height="74"
              viewBox="-38 -70 76 74"
              className="overflow-visible -translate-x-[38px] -translate-y-[70px]"
            >
              <ellipse
                cx="0"
                cy="0"
                rx="24"
                ry="6"
                fill="rgba(16, 185, 129, 0.35)"
              />
              <polygon
                points="0,-54 16,-28 0,-4 -16,-28"
                fill={goalReached ? "#34d399" : "rgba(16,185,129,0.28)"}
                stroke="#6ee7b7"
                strokeWidth="2"
                className="animate-plat-bob"
              />
              <circle
                cx="0"
                cy="-28"
                r="5"
                fill="#ecfdf5"
                className="animate-plat-pulse"
              />
              <text
                x="0"
                y="-60"
                textAnchor="middle"
                fill="#6ee7b7"
                fontSize="8"
                fontWeight="800"
                fontFamily="monospace"
              >
                {goalReached ? "★ CORE SYNCED ★" : "FINAL CORE BEACON"}
              </text>
            </svg>
          </div>
        )}

        {/* Red Bug Spikes */}
        {snapshot.spikes.map((s) => {
          const n = Math.max(3, Math.floor(s.w / 10));
          const tw = s.w / n;
          return (
            <div
              key={s.id}
              className="absolute top-0 left-0"
              style={{ transform: `translate3d(${s.x}px, ${s.y}px, 0)` }}
            >
              <svg
                width={s.w}
                height="26"
                viewBox={`0 -26 ${s.w} 26`}
                className="overflow-visible -translate-y-[26px] animate-plat-pulse"
              >
                {Array.from({ length: n }).map((_, i) => (
                  <polygon
                    key={i}
                    points={`${i * tw},0 ${i * tw + tw / 2},-12 ${(i + 1) * tw},0`}
                    fill="#e11d48"
                    stroke="#fda4af"
                    strokeWidth="1"
                  />
                ))}
                <text
                  x={s.w / 2}
                  y="-16"
                  textAnchor="middle"
                  fill="#fda4af"
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  ⚠ BUGS
                </text>
              </svg>
            </div>
          );
        })}

        {/* Collectible Data Shards */}
        {snapshot.coins.map((coin) => (
          <div
            key={coin.id}
            ref={(el) => {
              if (el) coinElsRef.current.set(coin.id, el);
              else coinElsRef.current.delete(coin.id);
            }}
            className="absolute top-0 left-0"
            style={{
              transform: `translate3d(${coin.x}px, ${coin.y}px, 0)`,
              display: coin.collected ? "none" : "block",
            }}
          >
            <div className="animate-plat-bob -translate-x-1/2 -translate-y-1/2">
              <svg width="26" height="26" viewBox="-13 -13 26 26">
                <circle cx="0" cy="0" r="12" fill="rgba(250, 204, 21, 0.2)" />
                <polygon
                  points="0,-9 7,0 0,9 -7,0"
                  fill="#facc15"
                  stroke="#fef08a"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="0" r="2.2" fill="#854d0e" />
              </svg>
            </div>
          </div>
        ))}

        {/* Patrolling Scope Creep Crawlers */}
        {snapshot.crawlers.map((c) => (
          <div
            key={c.id}
            ref={(el) => {
              if (el) crawlerElsRef.current.set(c.id, el);
              else crawlerElsRef.current.delete(c.id);
            }}
            className="absolute top-0 left-0 w-0 h-0 will-change-transform"
            style={{
              transform: "translate3d(-999px, -999px, 0)",
              transformOrigin: "0 0",
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="-17 -32 34 34"
              className="overflow-visible absolute"
              style={{ left: -17, top: -32 }}
            >
              <ellipse cx="0" cy="1" rx="12" ry="3" fill="rgba(0,0,0,0.4)" />
              <line x1="-6" y1="-6" x2="-9" y2="-1" stroke="#7f1d1d" strokeWidth="2" />
              <line x1="0" y1="-6" x2="-3" y2="0" stroke="#7f1d1d" strokeWidth="2" />
              <line x1="6" y1="-6" x2="3" y2="-1" stroke="#7f1d1d" strokeWidth="2" />
              <ellipse
                cx="0"
                cy="-10"
                rx="13"
                ry="8.5"
                fill="#be123c"
                stroke="#fecdd3"
                strokeWidth="1.4"
              />
              <line x1="-2" y1="-18" x2="-2" y2="-2" stroke="rgba(254,205,211,0.6)" />
              <circle cx="7" cy="-12" r="3" fill="#ffffff" />
              <circle cx="2.5" cy="-13" r="2.5" fill="#ffffff" />
              <circle cx="8" cy="-12" r="1.4" fill="#0f172a" />
              <circle cx="3.3" cy="-13" r="1.2" fill="#0f172a" />
              <line x1="6" y1="-17" x2="11" y2="-23" stroke="#fda4af" strokeWidth="1.2" />
            </svg>
          </div>
        ))}

        {/* Hovering Spam Drones (including Final Core Boss Drone) */}
        {snapshot.drones.map((d) => (
          <div
            key={d.id}
            ref={(el) => {
              if (el) droneElsRef.current.set(d.id, el);
              else droneElsRef.current.delete(d.id);
            }}
            className="absolute top-0 left-0 will-change-transform"
            style={{ transform: "translate3d(-999px, -999px, 0)" }}
          >
            <svg
              width={d.isBoss ? "46" : "34"}
              height={d.isBoss ? "42" : "34"}
              viewBox="-17 -16 34 34"
              className="overflow-visible -translate-x-1/2 -translate-y-1/2"
            >
              <line
                x1="-15"
                y1="-10"
                x2="15"
                y2="-10"
                stroke="rgba(226,232,240,0.8)"
                strokeWidth="2"
                className="animate-plat-rotor"
              />
              <rect x="-1.5" y="-10" width="3" height="5" fill="#64748b" />
              <rect
                x="-13"
                y="-6"
                width="26"
                height="12"
                rx="5"
                fill={d.isBoss ? "#3b0764" : "#1e293b"}
                stroke={d.isBoss ? "#f43f5e" : "#fb923c"}
                strokeWidth="1.5"
              />
              <circle cx="0" cy="0" r="3.2" fill="#ef4444" className="animate-plat-pulse" />
              <text
                x="0"
                y="16"
                textAnchor="middle"
                fill={d.isBoss ? "#fda4af" : "#fdba74"}
                fontSize="7"
                fontWeight="700"
                fontFamily="monospace"
              >
                {d.isBoss ? "GUARDIAN" : "SPAM"}
              </text>
            </svg>
          </div>
        ))}

        {/* Pooled FX Particles */}
        {Array.from({ length: PARTICLE_POOL_SIZE }).map((_, i) => (
          <div
            key={`p-${i}`}
            ref={(el) => {
              particleElsRef.current[i] = el;
            }}
            className="absolute top-0 left-0 rounded-full will-change-transform"
            style={{ opacity: 0, width: 5, height: 5 }}
          />
        ))}

        {/* Pooled Floating Text */}
        {Array.from({ length: FLOATER_POOL_SIZE }).map((_, i) => (
          <div
            key={`f-${i}`}
            ref={(el) => {
              floaterElsRef.current[i] = el;
            }}
            className="absolute top-0 left-0 font-mono text-[11px] font-extrabold whitespace-nowrap will-change-transform drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]"
            style={{ opacity: 0 }}
          />
        ))}

        {/* Tiny-Jevon Hero */}
        <div
          ref={heroElRef}
          className="absolute top-0 left-0 w-0 h-0 will-change-transform"
          style={{ transform: "translate3d(-999px, -999px, 0)" }}
        >
          <div
            ref={heroInteractRef}
            className="absolute -top-[58px] left-0 -translate-x-1/2 px-1.5 py-0.5 rounded bg-emerald-400 text-slate-950 font-mono text-[9px] font-extrabold whitespace-nowrap shadow transition-opacity duration-150"
            style={{ opacity: 0 }}
          >
            [E] ACTIVATE
          </div>

          <div
            ref={heroInnerRef}
            className="w-0 h-0 will-change-transform"
            style={{ transformOrigin: "0 0" }}
          >
            <svg
              width="38"
              height="44"
              viewBox="-19 -42 38 44"
              className="overflow-visible absolute"
              style={{ left: -19, top: -42 }}
            >
              <ellipse cx="0" cy="1" rx="11" ry="3.2" fill="rgba(0,0,0,0.45)" />
              <path d="M-5 -18 Q-14 -17 -17 -10 L-7 -12 Z" fill="#f59e0b" />
              <rect
                x="-6"
                y="-8"
                width="5.5"
                height="8"
                rx="2"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1"
              />
              <rect
                x="1"
                y="-8"
                width="5.5"
                height="8"
                rx="2"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1"
              />
              <rect
                x="-8"
                y="-21"
                width="16"
                height="14"
                rx="4.5"
                fill="#0ea5e9"
                stroke="#082f49"
                strokeWidth="1.4"
              />
              <rect x="1" y="-19" width="3.2" height="9" fill="#fde047" />
              <rect x="-2.5" y="-19" width="4.5" height="9.5" rx="2" fill="#38bdf8" />
              <circle
                cx="0"
                cy="-28"
                r="8.2"
                fill="#fcd5b5"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <path d="M-8.8 -29.5 A8.5 8.5 0 0 1 8.2 -29.5 Z" fill="#0f172a" />
              <polygon points="-8,-31 -12,-34 -5,-35" fill="#0f172a" />
              <circle cx="3.2" cy="-27.8" r="1.4" fill="#0f172a" />
            </svg>
          </div>
        </div>
      </div>

      {/* Off-screen hero indicator */}
      <div
        ref={offscreenArrowRef}
        data-platformer-ignore
        className="fixed top-0 left-0 z-40 pointer-events-none flex flex-col items-center gap-0.5 will-change-transform transition-opacity duration-150"
        style={{ opacity: 0 }}
      >
        <div
          ref={offscreenTriRef}
          className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-sky-400"
        />
        <span className="font-mono text-[9px] font-bold text-sky-100 bg-sky-950/90 border border-sky-400/50 px-1.5 py-0.5 rounded">
          JEVON
        </span>
      </div>

      {/* Crash / revive banner */}
      {crashMsg && (
        <div
          data-platformer-ignore
          className="fixed top-20 left-1/2 -translate-x-1/2 z-40 pointer-events-none rounded-xl border border-rose-400/60 bg-rose-950/95 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold text-rose-100 shadow-2xl"
        >
          {crashMsg}
        </div>
      )}

      {/* Mission Accomplished Celebration Modal */}
      {showVictory && (
        <div
          data-platformer-ignore
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-emerald-400/50 bg-[#0a1026]/95 p-6 shadow-2xl text-center">
            <button
              onClick={() => setShowVictory(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
              <Trophy className="h-7 w-7" />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-300 font-bold">
              CORE TRANSMISSION COMPLETE
            </div>
            <h3 className="text-2xl font-extrabold text-white mt-1">
              Portfolio Cleared — Rank {rankGrade}
            </h3>
            <p className="text-xs text-slate-300 mt-1.5">
              You navigated Jevon&apos;s systems architecture from Hero to Contact Core!
            </p>

            <div className="grid grid-cols-3 gap-2.5 my-5">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-[10px] text-slate-400">TIME</div>
                <div className="text-lg font-extrabold text-cyan-300">{victoryTimeSec}s</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-[10px] text-slate-400">SHARDS</div>
                <div className="text-lg font-extrabold text-amber-300">
                  {coinsCollected}/{totalCoins}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-[10px] text-slate-400">MISSIONS</div>
                <div className="text-lg font-extrabold text-emerald-300">
                  {completedMissions}/4
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <button
                onClick={resetLevel}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Play Again
              </button>
              <button
                onClick={() => {
                  setShowVictory(false);
                  setMode("clean");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                View Static CV
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compact HUD + Expandable Missions Checklist (top on mobile so thumbs stay free, bottom on desktop) */}
      <div
        data-platformer-ignore
        className="fixed top-[70px] xl:top-auto xl:bottom-3.5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 max-w-[96vw]"
      >
        {/* Expandable Mission Checklist Drawer */}
        {missionsOpen && (
          <div className="order-2 xl:order-1 w-[340px] max-w-[92vw] rounded-2xl border border-cyan-400/35 bg-[#080d22]/95 p-3.5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 font-bold flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5" />
                Active Missions ({completedMissions}/4)
              </span>
              <button
                onClick={() => setMissionsOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2">
              {missions.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border px-2.5 py-2 text-xs ${
                    m.done
                      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                      : "border-white/10 bg-white/[0.03] text-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-semibold">
                      {m.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-cyan-400 flex-shrink-0" />
                      )}
                      {m.title}
                    </span>
                    <span className="font-mono text-[10px] text-cyan-300 font-bold">
                      {m.progress}
                    </span>
                  </div>
                  {!m.done && (
                    <p className="text-[10px] text-slate-400 mt-0.5 pl-5">
                      {m.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Slim Live Objective Directive Strip (Desktop) */}
        {nextMission && !missionsOpen && (
          <button
            onClick={() => setMissionsOpen(true)}
            className="hidden xl:inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#080d22]/85 px-3 py-1 text-[11px] text-slate-200 shadow backdrop-blur-md hover:border-cyan-400/50 transition-colors cursor-pointer"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[10px] text-cyan-300 font-bold">
              OBJECTIVE:
            </span>
            <span className="font-medium">{nextMission.title}</span>
            <span className="font-mono text-[10px] text-amber-300 font-bold">
              ({nextMission.progress})
            </span>
          </button>
        )}

        {/* Main Compact Status & Control Bar */}
        <div className="order-1 xl:order-2 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-cyan-400/35 bg-[#080d22]/92 px-2.5 sm:px-3 py-1.5 shadow-2xl shadow-black/50 backdrop-blur-md">
          {/* Hearts */}
          <span className="inline-flex items-center gap-0.5 rounded-lg bg-rose-500/10 border border-rose-400/30 px-2 py-1">
            {Array.from({ length: MAX_LIVES }).map((_, i) => (
              <Heart
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < lives ? "fill-rose-500 text-rose-400" : "text-slate-600"
                }`}
              />
            ))}
          </span>

          {/* Missions Toggle Pill */}
          <button
            onClick={() => setMissionsOpen((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
              completedMissions === 4
                ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                : "bg-cyan-500/15 border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/25"
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            {completedMissions}/4
            <ChevronUp
              className={`h-3 w-3 transition-transform ${
                missionsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <span
            title="Data Shards collected"
            className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 border border-amber-400/35 px-2 py-1 font-mono text-[11px] font-bold text-amber-300"
          >
            <Sparkles className="h-3 w-3" />
            {coinsCollected}/{totalCoins}
          </span>

          <span
            title="Bugs & drones squashed"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-lime-500/10 border border-lime-400/30 px-2 py-1 font-mono text-[11px] font-bold text-lime-300"
          >
            <Bug className="h-3 w-3" />
            {stomps}
          </span>

          <div className="hidden xl:flex items-center gap-1 text-[10px] text-slate-300 px-1.5 border-l border-white/10">
            <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono">A/D</kbd>
            <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono">Space</kbd>
            <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono">Shift</kbd>
            <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono">S</kbd>
            <span className="text-slate-400 ml-0.5">Slam</span>
          </div>

          {canClickUnderFeet && (
            <button
              onClick={triggerActivateCard}
              className="hidden xl:inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 px-2 py-1 font-mono text-[10px] font-bold text-emerald-200 hover:bg-emerald-500/30 transition-colors cursor-pointer"
            >
              <span className="px-1 rounded bg-emerald-400 text-slate-950 text-[9px] font-extrabold">
                E
              </span>
              {standingLabel?.slice(0, 14)}
            </button>
          )}

          <button
            onClick={summonToViewport}
            title="Summon Jevon to your current screen"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Summon</span>
          </button>

          <button
            onClick={resetLevel}
            title="Restart run"
            className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => setMode("clean")}
            className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950 shadow-md hover:bg-amber-300 transition-colors cursor-pointer"
          >
            <FastForward className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Static CV</span>
            <span className="sm:hidden">CV</span>
          </button>
        </div>
      </div>

      {/* Dedicated Mobile / Tablet Thumb Controls (Ergonomic D-Pad + Action Pad) */}
      <div
        data-platformer-ignore
        className="xl:hidden fixed inset-x-0 bottom-5 z-40 px-4 flex items-end justify-between pointer-events-none select-none"
      >
        {/* Bottom-Left Thumb D-Pad */}
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            aria-label="Move Left"
            onPointerDown={(e) => {
              e.preventDefault();
              simRef.current.touch.left = true;
              simRef.current.activeCameraFollow = true;
            }}
            onPointerUp={() => (simRef.current.touch.left = false)}
            onPointerCancel={() => (simRef.current.touch.left = false)}
            onPointerLeave={() => (simRef.current.touch.left = false)}
            onContextMenu={(e) => e.preventDefault()}
            className="h-13 w-13 rounded-2xl border border-cyan-400/40 bg-[#080d22]/85 text-cyan-100 text-lg font-bold shadow-xl backdrop-blur-md active:scale-95 active:bg-cyan-500/40 touch-none select-none"
          >
            ◀
          </button>
          <button
            type="button"
            aria-label="Move Right"
            onPointerDown={(e) => {
              e.preventDefault();
              simRef.current.touch.right = true;
              simRef.current.activeCameraFollow = true;
            }}
            onPointerUp={() => (simRef.current.touch.right = false)}
            onPointerCancel={() => (simRef.current.touch.right = false)}
            onPointerLeave={() => (simRef.current.touch.right = false)}
            onContextMenu={(e) => e.preventDefault()}
            className="h-13 w-13 rounded-2xl border border-cyan-400/40 bg-[#080d22]/85 text-cyan-100 text-lg font-bold shadow-xl backdrop-blur-md active:scale-95 active:bg-cyan-500/40 touch-none select-none"
          >
            ▶
          </button>
        </div>

        {/* Bottom-Right Thumb Action Cluster */}
        <div className="flex flex-col items-end gap-2 pointer-events-auto">
          {canClickUnderFeet && (
            <button
              type="button"
              onClick={triggerActivateCard}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3 py-1.5 font-mono text-xs font-extrabold text-slate-950 shadow-lg active:scale-95 touch-none select-none"
            >
              ⚡ ACTIVATE
            </button>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Dash"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerDash();
              }}
              onContextMenu={(e) => e.preventDefault()}
              className="h-11 px-3 rounded-2xl border border-violet-400/45 bg-[#120e2e]/85 text-violet-200 font-mono text-[11px] font-extrabold shadow-xl backdrop-blur-md active:scale-95 active:bg-violet-500/40 touch-none select-none"
            >
              DASH
            </button>
            <button
              type="button"
              aria-label="Slam or Drop"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerDown();
              }}
              onContextMenu={(e) => e.preventDefault()}
              className="h-11 w-11 rounded-2xl border border-amber-400/45 bg-[#1c1509]/85 text-amber-200 text-base font-bold shadow-xl backdrop-blur-md active:scale-95 active:bg-amber-500/40 touch-none select-none"
            >
              ▼
            </button>
            <button
              type="button"
              aria-label="Jump"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerJump();
              }}
              onContextMenu={(e) => e.preventDefault()}
              className="h-13 px-4 rounded-2xl border border-cyan-300/60 bg-cyan-500/30 text-cyan-50 font-mono text-xs font-extrabold shadow-xl backdrop-blur-md active:scale-95 active:bg-cyan-400/60 touch-none select-none"
            >
              JUMP
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
