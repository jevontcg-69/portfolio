"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  CheckCircle2,
  Atom,
  Workflow,
  ShieldAlert,
  Code2,
} from "lucide-react";
import { useGame } from "@/components/game/GameContext";
import { CharacterSheetCard } from "@/components/sections/Hero";

interface DialogueTopic {
  id: string;
  prompt: string;
  tag: string;
  answer: string;
  takeaway: string;
  icon: React.ReactNode;
}

const DIALOGUE_TOPICS: DialogueTopic[] = [
  {
    id: "physics-to-pm",
    prompt: "How does a B.Sc. (Hons) in Physics make you a stronger Project Manager & Systems Analyst?",
    tag: "Origin Lore",
    answer:
      "Physics trained me to strip noisy, complex systems down to first principles. Whether modeling Hybrid PV-Diesel microgrids in SIMULINK or mapping workflows across 7 solar departments, I treat operational bottlenecks like physical constraints—quantify the friction, design a clean architecture, and validate with measurable UAT criteria.",
    takeaway: "First-principles decomposition → zero-fluff system specs.",
    icon: <Atom className="h-5 w-5 text-cyan-400" />,
  },
  {
    id: "erp-30k",
    prompt: "How did you save over RM 30,000 during the Odoo 17 ERP delivery?",
    tag: "Cost Defense",
    answer:
      "Before approving third-party vendor quotes, I audited every requested customization against actual ground-level workflows. Many requests were symptoms of broken manual habits rather than genuine ERP gaps. By re-engineering the process first and building targeted Odoo 17 modules in-house, we avoided over RM30,000 in external licensing and customization bloat.",
    takeaway: "Audit the process before writing the check—or the code.",
    icon: <ShieldAlert className="h-5 w-5 text-emerald-400" />,
  },
  {
    id: "team-adoption",
    prompt: "How do you get field & ops teams to actually leave WhatsApp and Google Sheets?",
    tag: "Adoption Strategy",
    answer:
      "Tools fail when they create extra clicks for field teams. When I built our Centralized O&M Working Hub and Digital Operations PM App, I involved technicians and all 10 ops team members directly in UAT and automated their biggest pain point—site-visit PDF reports and weekly executive updates. Response speed jumped 70%+ and report prep time dropped 70%–80%.",
    takeaway: "Eliminate the user's manual paperwork and 100% adoption follows.",
    icon: <Workflow className="h-5 w-5 text-violet-400" />,
  },
  {
    id: "fullstack-consulting",
    prompt: "What end-to-end systems do you deliver as an Independent Consultant?",
    tag: "Full-Stack Build",
    answer:
      "I handle the complete lifecycle—from stakeholder discovery and PostgreSQL schema design to React/Next.js frontends and Linux VPS deployment. Recent deliveries include Ultima Global Logistic's web & daily operations system, a Travel & Hospitality proforma invoicing platform, Harrison Labs Indonesia's brand site, and an RBAC Membership Management System.",
    takeaway: "Business Analyst clarity + Full-Stack execution in one operator.",
    icon: <Code2 className="h-5 w-5 text-amber-400" />,
  },
];

export function About() {
  const { mode, awardXp } = useGame();
  const [selectedId, setSelectedId] = useState<string>(DIALOGUE_TOPICS[0].id);

  const activeTopic =
    DIALOGUE_TOPICS.find((t) => t.id === selectedId) || DIALOGUE_TOPICS[0];

  const handleSelect = (topic: DialogueTopic) => {
    setSelectedId(topic.id);
    awardXp(`dialogue:${topic.id}`, 15, `Dialogue Unlocked: ${topic.tag}`);
  };

  return (
    <section id="about" className="py-24 bg-[#0c112b]/70">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Act I • Executive Origin &amp; Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-3">
            Bridging Physics, Operations &amp; Enterprise Software
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Before managing ERP rollouts or leading 7-department UATs, my training began in Physics laboratories—learning to strip noisy real-world systems down to their governing equations. Select any question below to explore how that mindset drives my delivery today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Prompt Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {DIALOGUE_TOPICS.map((topic, idx) => {
              const isSelected = topic.id === selectedId;
              return (
                <button
                  key={topic.id}
                  onClick={() => handleSelect(topic)}
                  className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? "border-cyan-400/60 bg-cyan-500/10 shadow-lg shadow-cyan-500/10"
                      : "border-border/60 bg-card/60 hover:border-cyan-400/30 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      {topic.tag}
                    </span>
                    {topic.icon}
                  </div>
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {topic.prompt}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Dialogue Response Box */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#131b3e] via-[#101633] to-[#0b1026] p-6 sm:p-8 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center gap-3 pb-5 mb-6 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-cyan-300 font-bold">
                      HIZKIA JEVON CHANDRA // {activeTopic.tag.toUpperCase()}
                    </div>
                    <div className="text-xs text-slate-400">
                      ERS Energy Digital PM &amp; Independent Systems Consultant
                    </div>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                  &ldquo;{activeTopic.prompt}&rdquo;
                </h3>

                <p className="text-base text-slate-200/90 leading-relaxed mb-6">
                  {activeTopic.answer}
                </p>
              </div>

              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 font-bold">
                    Key Principle
                  </div>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {activeTopic.takeaway}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
