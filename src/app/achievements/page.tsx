"use client";

import { Achievements } from "@/components/sections/Achievements";
import { Timeline } from "@/components/sections/Timeline";

export default function AchievementsPage() {
  return (
    <div className="min-h-screen pt-6">
      <Achievements />
      <Timeline />
    </div>
  );
}
