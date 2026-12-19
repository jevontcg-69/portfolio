"use client";

import { Shield, BarChart3, Wrench, Server } from "lucide-react";

interface ImpactModule {
  id: string;
  chaosDetail: string;
  fixStack: string;
  resolvedTitle: string;
  resolvedDetail: string;
  lootLabel: string;
  icon: React.ReactNode;
}

const MODULES: ImpactModule[] = [
  {
    id: "om-hub",
    chaosDetail:
      "Technicians & dispatchers juggling site tickets, tool calibration, and safety forms across scattered chat threads.",
    fixStack: "AppSheet • Google Apps Script • Client Portal",
    resolvedTitle: "Unified O&M Platform Online",
    resolvedDetail:
      "Ticketing, scheduling, safety checklists, tool calibration & automated site-visit reports centralized in one hub.",
    lootLabel: "+70% Response Speed",
    icon: <Wrench className="h-5 w-5 text-cyan-400" />,
  },
  {
    id: "odoo-audit",
    chaosDetail:
      "External vendor quoting costly add-on modules while spreadsheet CRM uploads create duplicate lead errors.",
    fixStack: "Odoo 17 • Python • Automated CRM Deduplication",
    resolvedTitle: "Lean Odoo 17 ERP & Clean CRM Active",
    resolvedDetail:
      "Unnecessary 3rd-party customizations audited out; custom internal Odoo 17 modules & automated bulk lead dedup deployed.",
    lootLabel: "RM 30,000+ Saved",
    icon: <Shield className="h-5 w-5 text-emerald-400" />,
  },
  {
    id: "exec-pm",
    chaosDetail:
      "10 operations team members spending hours compiling weekly status sheets for executive visibility.",
    fixStack: "Task Tracker • Live Executive Dashboard Sync",
    resolvedTitle: "Live Executive Telemetry Synced (10/10 Adopted)",
    resolvedDetail:
      "Department-wide PM app adopted by all 10 members, auto-syncing live capacity and progress to leadership dashboards.",
    lootLabel: "-80% Report Prep Time",
    icon: <BarChart3 className="h-5 w-5 text-violet-400" />,
  },
  {
    id: "pg-vps",
    chaosDetail:
      "Unlinked booking trackers, manual proforma invoices, and unverified server backup routines.",
    fixStack: "PostgreSQL • VPS • Proforma PDF • Daily Backups",
    resolvedTitle: "Governed Relational Infrastructure Locked",
    resolvedDetail:
      "End-to-end booking-to-proforma invoicing, multi-tier RBAC permissions, and automated daily DB/server backups active.",
    lootLabel: "100% Data Governance",
    icon: <Server className="h-5 w-5 text-amber-400" />,
  },
];

export function WorkflowSimulator() {
  return (
    <section className="py-20 bg-[#0b1026]/55 border-y border-cyan-500/15 backdrop-blur-[2px]">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Operational Impact Summary
          </span>
          <h2 className="text-3xl font-bold tracking-tight mt-2 mb-3">
            How I Transform Manual Workflows into Scalable Systems
          </h2>
          <p className="text-muted-foreground">
            Every platform I deliver targets measurable cost reduction, cycle-time compression, and executive visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODULES.map((mod) => (
            <div
              key={mod.id}
              data-platform
              className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-primary/10">
                      {mod.icon}
                    </div>
                    <h3 className="font-bold text-base">{mod.resolvedTitle}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-xs font-semibold">
                    {mod.lootLabel}
                  </span>
                </div>
                <p className="text-xs text-rose-300/80 mb-2">
                  <strong className="text-rose-300">Before:</strong> {mod.chaosDetail}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">After:</strong> {mod.resolvedDetail}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 text-xs font-mono text-muted-foreground">
                {mod.fixStack}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
