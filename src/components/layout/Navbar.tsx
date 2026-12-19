"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Footprints,
  FastForward,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGame, ViewMode } from "@/components/game/GameContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode, level, xp } = useGame();

  const navItems = [
    { name: "Overview", href: "/#about" },
    { name: "Experience", href: "/#journey" },
    { name: "Competencies", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Honors", href: "/#achievements" },
    { name: "Contact", href: "/#contact" },
    { name: "Resume", href: "/resume" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const modes: {
    key: ViewMode;
    label: string;
    short: string;
    icon: React.ReactNode;
    isEscape?: boolean;
  }[] = [
    {
      key: "platformer",
      label: "Game Mode",
      short: "Play",
      icon: <Footprints className="h-3.5 w-3.5" />,
    },
    {
      key: "clean",
      label: "Static CV",
      short: "CV",
      icon: <FastForward className="h-3.5 w-3.5" />,
      isEscape: true,
    },
  ];

  return (
    <nav
      data-platformer-ignore
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#0a0e27]/92 backdrop-blur-xl border-cyan-500/20 shadow-lg shadow-black/20"
          : "bg-[#0a0e27]/70 backdrop-blur-md border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <Image
              src="/headshot.png"
              alt="Hizkia Jevon Chandra"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover border border-cyan-400/50 shadow-sm shadow-cyan-500/20 flex-shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base font-bold tracking-tight text-foreground truncate">
                Hizkia Jevon Chandra
              </span>
              {mode !== "clean" ? (
                <span className="font-mono text-[10px] text-cyan-400 tracking-wider hidden md:block">
                  SYSTEMS ARCHITECT • RANK {level} ({xp} XP)
                </span>
              ) : (
                <span className="text-[11px] text-muted-foreground hidden md:block">
                  Project Manager • System Analyst • Business Analyst
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden 2xl:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-cyan-300 transition-colors px-2.5 py-2 rounded-md text-xs font-medium tracking-wide"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* 4-Way Game Style & "Static CV" Escape Switcher */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center rounded-full border border-white/15 bg-[#090d20]/90 p-0.5 gap-0.5">
              {modes.map((m) => {
                const active = mode === m.key;
                return (
                  <button
                    key={m.key}
                    onClick={() => setMode(m.key)}
                    title={
                      m.isEscape
                        ? "Skip games and view clean Static CV"
                        : `Switch to ${m.label} mode`
                    }
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                      active
                        ? m.isEscape
                          ? "bg-amber-400 text-slate-950 font-extrabold shadow"
                          : "bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 shadow"
                        : m.isEscape
                        ? "text-amber-300 hover:bg-amber-400/15"
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    {m.icon}
                    <span className="hidden lg:inline">{m.label}</span>
                    <span className="lg:hidden">{m.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="2xl:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-muted-foreground hover:text-foreground p-2 focus:outline-none"
              >
                <span className="sr-only">Open menu</span>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="2xl:hidden bg-[#0a0e27]/95 backdrop-blur-xl border-b border-cyan-500/20">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-cyan-300 block px-3 py-2 rounded-md text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
