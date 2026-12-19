"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, Briefcase, GraduationCap, Wrench } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useGame } from "@/components/game/GameContext";

export default function ResumePage() {
  const { mode, awardXp } = useGame();

  useEffect(() => {
    awardXp("page:resume", 20, "Opened Official Resume Dossier");
  }, [awardXp]);

  return (
    <div className="min-h-screen py-16">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Curriculum Vitae
              </span>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">
                {PROFILE_DATA.name} — Resume
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {PROFILE_DATA.cleanHeadline} • {PROFILE_DATA.location}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5 mr-2 text-cyan-400" />
                Open in New Tab
              </a>
              <a
                href="/resume.pdf"
                download="Hizkia_Jevon_Chandra_Resume.pdf"
                onClick={() =>
                  awardXp("download:resume", 20, "Downloaded Resume PDF")
                }
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Download className="h-3.5 w-3.5 mr-2" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Quick Summary Cards */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#101634]/85 p-5">
              <div className="flex items-center gap-2 font-bold text-sm text-white mb-1.5">
                <Briefcase className="h-4 w-4 text-cyan-400" />
                Leadership &amp; Delivery
              </div>
              <p className="text-xs text-slate-300/85 leading-relaxed">
                Digital Project Management at ERS Energy + Independent Full-Stack Systems Consulting (RM30k+ ERP savings, -80% reporting time, +70% response speed).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101634]/85 p-5">
              <div className="flex items-center gap-2 font-bold text-sm text-white mb-1.5">
                <GraduationCap className="h-4 w-4 text-amber-400" />
                Academic Foundation
              </div>
              <p className="text-xs text-slate-300/85 leading-relaxed">
                B.Sc. (Hons) in Physics — Universiti Sains Malaysia (CGPA 3.37, Dean&apos;s List); Foundation in Science — Swinburne (CGPA 3.74, DVC Scholarship).
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101634]/85 p-5">
              <div className="flex items-center gap-2 font-bold text-sm text-white mb-1.5">
                <Wrench className="h-4 w-4 text-emerald-400" />
                Core Stack
              </div>
              <p className="text-xs text-slate-300/85 leading-relaxed">
                Odoo 17 (incl. Helpdesk), Laravel, React/Next.js, n8n, Google Apps Script, PostgreSQL, SQL, Python, Power BI, Docker, VPS, MATLAB/SIMULINK.
              </p>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="rounded-2xl border border-cyan-400/30 bg-[#0d132e] p-3 sm:p-4 shadow-2xl">
            <div className="w-full h-[820px] rounded-xl overflow-hidden border border-white/10 bg-slate-950">
              <iframe
                src="/resume.pdf"
                className="w-full h-full"
                title="Hizkia Jevon Chandra Resume Preview"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
