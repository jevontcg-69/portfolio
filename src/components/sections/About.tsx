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
    prompt: "How does a Physics degree translate to Project Management & Systems Analysis?",
    tag: "Methodology",
    answer:
      "Physics trained me to reduce complex, noisy operations to first principles. Whether modeling microgrids in SIMULINK or aligning 7 solar departments in UAT, I quantify the bottleneck first, design a lean system spec, and validate against measurable KPIs.",
    takeaway: "First-principles decomposition → lean, measurable specifications.",
    icon: <Atom className="h-5 w-5 text-cyan-400" />,
  },
  {
    id: "erp-30k",
    prompt: "How did you save RM 30,000+ on the Odoo 17 ERP rollout?",
    tag: "Cost Governance",
    answer:
      "I audited every vendor customization request against actual ground-level workflows before approving spend. By fixing broken manual habits first and building targeted Odoo 17 modules in-house, we eliminated RM 30,000+ in external add-on costs.",
    takeaway: "Audit the workflow before approving vendor scope.",
    icon: <ShieldAlert className="h-5 w-5 text-emerald-400" />,
  },
  {
    id: "team-adoption",
    prompt: "How do you drive 100% adoption across field and operations teams?",
    tag: "Change Management",
    answer:
      "I embed end-users directly into UAT and automate their most repetitive paperwork—like site-visit PDFs and weekly executive sheets. Removing manual friction drove 10/10 team adoption, +70% response speed, and 70–80% faster reporting.",
    takeaway: "Remove manual paperwork and adoption takes care of itself.",
    icon: <Workflow className="h-5 w-5 text-violet-400" />,
  },
  {
    id: "fullstack-consulting",
    prompt: "What do you deliver as an Independent Systems Consultant?",
    tag: "End-to-End Delivery",
    answer:
      "Full lifecycle ownership—from stakeholder discovery and PostgreSQL schema design to Next.js frontends and Linux VPS operations. Recent deliveries span freight logistics, hospitality invoicing, brand storefronts, and RBAC membership systems.",
    takeaway: "Business Analyst clarity paired with full-stack execution.",
    icon: <Code2 className="h-5 w-5 text-amber-400" />,
  },
];

export function About() {
  const { awardXp } = useGame();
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
            Executive Approach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-3">
            How I Solve Operational Bottlenecks
          </h2>
          <p className="text-muted-foreground text-base">
            Select a topic below to see how first-principles analysis translates into measurable business outcomes.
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
