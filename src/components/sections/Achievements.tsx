"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  GraduationCap,
  Briefcase,
  Shield,
  Eye,
  X,
  Calendar,
} from "lucide-react";
import { TROPHY_ITEMS, TrophyItem } from "@/data/portfolioData";
import { fetchSyncedTrophies } from "@/lib/portfolioSync";
import { useGame } from "@/components/game/GameContext";

export function Achievements() {
  const { mode, awardXp } = useGame();
  const [trophies, setTrophies] = useState<TrophyItem[]>(TROPHY_ITEMS);
  const [previewCert, setPreviewCert] = useState<TrophyItem | null>(null);

  useEffect(() => {
    fetchSyncedTrophies().then(setTrophies);
  }, []);

  const getIcon = (type: TrophyItem["type"]) => {
    switch (type) {
      case "award":
        return <Award className="h-5 w-5 text-amber-400" />;
      case "certification":
        return <GraduationCap className="h-5 w-5 text-cyan-400" />;
      case "leadership":
        return <Shield className="h-5 w-5 text-violet-400" />;
      default:
        return <Briefcase className="h-5 w-5 text-emerald-400" />;
    }
  };

  const getRarityStyle = (rarity: TrophyItem["rarity"]) => {
    switch (rarity) {
      case "Legendary":
        return "border-amber-400/40 bg-amber-500/10 text-amber-300";
      case "Epic":
        return "border-violet-400/40 bg-violet-500/10 text-violet-300";
      default:
        return "border-cyan-400/40 bg-cyan-500/10 text-cyan-300";
    }
  };

  const handleOpenCert = (item: TrophyItem) => {
    setPreviewCert(item);
    awardXp(`trophy:${item.id}`, 20, `Inspected Commendation: ${item.title}`);
  };

  return (
    <section
      id="achievements"
      className="py-24 bg-[#0c112b]/70 border-t border-border/50"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-3xl mb-14">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
            Act V • Honors, Scholarships &amp; Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-3">
            Milestones, Academic Awards &amp; Leadership
          </h2>
          <p className="text-muted-foreground">
            Enterprise cost-optimization impact, university academic scholarships, and multi-year organizational leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trophies.map((trophy, idx) => (
            <motion.div
              key={trophy.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#101634]/90 p-6 flex flex-col justify-between hover:border-amber-400/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(trophy.type)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center text-xs text-slate-400 font-mono">
                      <Calendar className="mr-1 h-3 w-3" />
                      {trophy.displayDate}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {trophy.title}
                </h3>
                <p className="text-xs font-medium text-cyan-300/80 mb-3">
                  {trophy.issuer}
                </p>
                <p className="text-sm text-slate-300/85 leading-relaxed">
                  {trophy.description}
                </p>
              </div>

              {trophy.image_url && (
                <button
                  onClick={() => handleOpenCert(trophy)}
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full rounded-xl border border-amber-400/30 bg-amber-500/10 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Official Commendation Letter
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Commendation Lightbox */}
      <AnimatePresence>
        {previewCert && previewCert.image_url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-400/40 bg-[#0d132e] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {previewCert.title}
                  </h4>
                  <p className="text-xs text-slate-400">{previewCert.issuer}</p>
                </div>
                <button
                  onClick={() => setPreviewCert(null)}
                  className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={previewCert.image_url}
                alt={previewCert.title}
                className="w-full h-auto rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
